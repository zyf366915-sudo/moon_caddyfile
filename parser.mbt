///|
priv struct Parser {
  tokens : Array[Token]
  mut pos : Int32
  errors : Array[ParseError]
}

///|
fn Parser::new(tokens : Array[Token], errors : Array[ParseError]) -> Parser {
  { tokens, pos: 0, errors, }
}

///|
fn Parser::peek(self : Parser) -> Token {
  if self.pos < self.tokens.length() {
    self.tokens[self.pos]
  } else {
    { kind: Eof, span: Span::new(1, 1), }
  }
}

///|
fn Parser::advance(self : Parser) -> Token {
  let tok = self.peek()
  if self.pos < self.tokens.length() {
    self.pos = self.pos + 1
  }
  tok
}

///|
fn Parser::skip_newlines_and_comments(self : Parser) -> Unit {
  while true {
    match self.peek().kind {
      Newline | Comment(_) => ignore(self.advance())
      _ => break
    }
  }
}

///|
fn token_text(kind : TokenKind) -> String? {
  match kind {
    Word(s) | Quoted(s) | RawString(s) | Heredoc(_, s) => Some(s)
    _ => None
  }
}

///|
fn is_snippet_header(s : String) -> String? {
  if s.length() >= 3 && s.has_prefix("(") && s.has_suffix(")") {
    let chars = chars_of(s)
    let inner = slice_to_string(chars, 1, chars.length() - 1)
    if inner.length() > 0 {
      Some(inner)
    } else {
      None
    }
  } else {
    None
  }
}

///|
fn split_comma_addresses(s : String) -> (Array[String], Bool) {
  let out : Array[String] = []
  let chars = chars_of(s)
  let n = chars.length()
  let mut start = 0
  for i = 0; i < n; i = i + 1 {
    if chars[i] == ',' {
      if i > start {
        out.push(slice_to_string(chars, start, i))
      }
      start = i + 1
    }
  }
  if start < n {
    out.push(slice_to_string(chars, start, n))
  }
  let had_trailing_comma = n > 0 && chars[n - 1] == ','
  (out, had_trailing_comma)
}

///|
fn Parser::parse_directive(self : Parser) -> Directive? {
  self.skip_newlines_and_comments()
  let first = self.peek()
  let name = match token_text(first.kind) {
    Some(s) => {
      ignore(self.advance())
      s
    }
    None => return None
  }
  let args : Array[String] = []
  let mut block : Array[Directive] = []

  while true {
    let tok = self.peek()
    match tok.kind {
      Newline | Comment(_) | Eof | RBrace => break
      LBrace => {
        ignore(self.advance())
        block = self.parse_block_body(tok.span)
        break
      }
      _ =>
        match token_text(tok.kind) {
          Some(arg) => {
            ignore(self.advance())
            args.push(arg)
          }
          None => break
        }
    }
  }

  // Consume optional trailing comment / newline
  while true {
    match self.peek().kind {
      Comment(_) => ignore(self.advance())
      Newline => {
        ignore(self.advance())
        break
      }
      _ => break
    }
  }

  Some({ name, args, block, span: first.span, })
}

///|
fn Parser::parse_block_body(
  self : Parser,
  open_span : Span,
) -> Array[Directive] {
  let directives : Array[Directive] = []
  while true {
    self.skip_newlines_and_comments()
    match self.peek().kind {
      RBrace => {
        ignore(self.advance())
        break
      }
      Eof => {
        self.errors.push({
          message: "Unclosed block `{` starting at line " +
          open_span.line.to_string(),
          span: open_span,
        })
        break
      }
      _ =>
        match self.parse_directive() {
          Some(d) => directives.push(d)
          None => {
            let bad = self.advance()
            self.errors.push({
              message: "Unexpected token inside block",
              span: bad.span,
            })
          }
        }
    }
  }
  directives
}

///|
/// Parse a Caddyfile source string into an AST plus any lexical/syntax errors.
pub fn parse(source : String) -> ParseResult {
  let lex_res = lex(source)
  let parser = Parser::new(lex_res.tokens, lex_res.errors)
  let mut global_options : GlobalOptions? = None
  let snippets : Array[Snippet] = []
  let sites : Array[SiteBlock] = []

  parser.skip_newlines_and_comments()

  // Optional leading Global Options block: `{ ... }`
  if parser.peek().kind is LBrace {
    let open = parser.advance()
    let directives = parser.parse_block_body(open.span)
    global_options = Some({ directives, span: open.span, })
  }

  while true {
    parser.skip_newlines_and_comments()
    let tok = parser.peek()
    match tok.kind {
      Eof => break
      RBrace => {
        ignore(parser.advance())
        parser.errors.push({
          message: "Unexpected closing brace `}` at top level",
          span: tok.span,
        })
        continue
      }
      LBrace => {
        let open = parser.advance()
        parser.errors.push({
          message: "Unexpected global options block `{` after site or snippet definitions",
          span: open.span,
        })
        ignore(parser.parse_block_body(open.span))
        continue
      }
      _ => ()
    }

    // Collect site addresses or snippet header
    let start_span = tok.span
    let raw_headers : Array[String] = []
    let mut expect_more_addr = false
    let mut saw_lbrace = false
    let mut lbrace_span = start_span

    while true {
      let cur = parser.peek()
      match cur.kind {
        LBrace => {
          let open = parser.advance()
          saw_lbrace = true
          lbrace_span = open.span
          break
        }
        Comment(_) => ignore(parser.advance())
        Newline => {
          ignore(parser.advance())
          if !expect_more_addr {
            break
          }
        }
        Eof | RBrace => break
        _ =>
          match token_text(cur.kind) {
            Some(text) => {
              ignore(parser.advance())
              let (parts, had_comma) = split_comma_addresses(text)
              for part in parts {
                if part.length() > 0 {
                  raw_headers.push(part)
                }
              }
              expect_more_addr = had_comma
            }
            None => break
          }
      }
    }

    if raw_headers.length() == 0 {
      continue
    }

    // Check if this is a snippet: `(name) { ... }`
    if raw_headers.length() == 1 && saw_lbrace {
      match is_snippet_header(raw_headers[0]) {
        Some(snippet_name) => {
          let directives = parser.parse_block_body(lbrace_span)
          snippets.push({ name: snippet_name, directives, span: start_span, })
          continue
        }
        None => ()
      }
    }

    if saw_lbrace {
      let directives = parser.parse_block_body(lbrace_span)
      sites.push({ addresses: raw_headers, directives, span: start_span, })
    } else {
      // Single-site implicit Caddyfile (no braces around site body)
      let directives : Array[Directive] = []
      while true {
        parser.skip_newlines_and_comments()
        match parser.peek().kind {
          Eof => break
          RBrace => {
            let bad = parser.advance()
            parser.errors.push({
              message: "Unexpected closing brace `}` in implicit site block",
              span: bad.span,
            })
            break
          }
          _ =>
            match parser.parse_directive() {
              Some(d) => directives.push(d)
              None => break
            }
        }
      }
      sites.push({ addresses: raw_headers, directives, span: start_span, })
    }
  }

  { caddyfile: { global_options, snippets, sites, }, errors: parser.errors, }
}
