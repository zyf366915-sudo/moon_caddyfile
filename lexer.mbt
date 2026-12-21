///|
/// Result of lexing a Caddyfile source string.
#derive(Eq, Debug)
pub struct LexResult {
  tokens : Array[Token]
  errors : Array[ParseError]
}

///|
fn is_horizontal_space(c : Char) -> Bool {
  c == ' ' || c == '\t' || c == '\r'
}

///|
fn chars_of(s : String) -> Array[Char] {
  let out : Array[Char] = []
  for c in s {
    out.push(c)
  }
  out
}

///|
fn slice_to_string(chars : Array[Char], start : Int32, end : Int32) -> String {
  let buf = StringBuilder()
  let mut i = start
  while i < end {
    buf.write_char(chars[i])
    i = i + 1
  }
  buf.to_string()
}

///|
/// Tokenize a Caddyfile source string into tokens with line/column spans.
pub fn lex(source : String) -> LexResult {
  let chars = chars_of(source)
  let n = chars.length()
  let tokens : Array[Token] = []
  let errors : Array[ParseError] = []
  let mut i = 0
  let mut line = 1
  let mut col = 1

  while i < n {
    let c = chars[i]

    // Skip spaces, tabs, and CR
    if is_horizontal_space(c) {
      i = i + 1
      if c != '\r' {
        col = col + 1
      }
      continue
    }

    // Newline
    if c == '\n' {
      tokens.push({ kind: Newline, span: Span::new(line, col), })
      i = i + 1
      line = line + 1
      col = 1
      continue
    }

    // Line comment starting with '#'
    if c == '#' {
      let start_span = Span::new(line, col)
      i = i + 1
      col = col + 1
      let buf = StringBuilder()
      while i < n && chars[i] != '\n' {
        if chars[i] != '\r' {
          buf.write_char(chars[i])
          col = col + 1
        }
        i = i + 1
      }
      tokens.push({ kind: Comment(buf.to_string()), span: start_span, })
      continue
    }

    // Standalone '{' (when not starting a placeholder like `{$ENV}` or `{http.uri}`)
    if c == '{' {
      let is_standalone = if i + 1 >= n {
        true
      } else {
        let next = chars[i + 1]
        is_horizontal_space(next) || next == '\n' || next == '#'
      }
      if is_standalone {
        tokens.push({ kind: LBrace, span: Span::new(line, col), })
        i = i + 1
        col = col + 1
        continue
      }
    }

    // Standalone '}'
    if c == '}' {
      let is_standalone = if i + 1 >= n {
        true
      } else {
        let next = chars[i + 1]
        is_horizontal_space(next) || next == '\n' || next == '#'
      }
      if is_standalone {
        tokens.push({ kind: RBrace, span: Span::new(line, col), })
        i = i + 1
        col = col + 1
        continue
      }
    }

    // Double-quoted string
    if c == '"' {
      let start_span = Span::new(line, col)
      i = i + 1
      col = col + 1
      let buf = StringBuilder()
      let mut closed = false
      while i < n {
        let ch = chars[i]
        if ch == '\\' && i + 1 < n {
          let next = chars[i + 1]
          match next {
            'n' => buf.write_char('\n')
            't' => buf.write_char('\t')
            'r' => buf.write_char('\r')
            '"' => buf.write_char('"')
            '\\' => buf.write_char('\\')
            _ => {
              buf.write_char('\\')
              buf.write_char(next)
            }
          }
          i = i + 2
          col = col + 2
        } else if ch == '"' {
          i = i + 1
          col = col + 1
          closed = true
          break
        } else {
          if ch == '\n' {
            line = line + 1
            col = 1
          } else {
            col = col + 1
          }
          buf.write_char(ch)
          i = i + 1
        }
      }
      if !closed {
        errors.push({
          message: "Unterminated double-quoted string",
          span: start_span,
        })
      }
      tokens.push({ kind: Quoted(buf.to_string()), span: start_span, })
      continue
    }

    // Backtick raw string
    if c == '`' {
      let start_span = Span::new(line, col)
      i = i + 1
      col = col + 1
      let buf = StringBuilder()
      let mut closed = false
      while i < n {
        let ch = chars[i]
        if ch == '`' {
          i = i + 1
          col = col + 1
          closed = true
          break
        } else {
          if ch == '\n' {
            line = line + 1
            col = 1
          } else {
            col = col + 1
          }
          buf.write_char(ch)
          i = i + 1
        }
      }
      if !closed {
        errors.push({
          message: "Unterminated raw backtick string",
          span: start_span,
        })
      }
      tokens.push({ kind: RawString(buf.to_string()), span: start_span, })
      continue
    }

    // Heredoc: <<MARKER\n...\nMARKER
    if c == '<' && i + 1 < n && chars[i + 1] == '<' {
      let start_span = Span::new(line, col)
      i = i + 2
      col = col + 2
      let marker_buf = StringBuilder()
      while i < n && chars[i] != '\n' && !is_horizontal_space(chars[i]) {
        marker_buf.write_char(chars[i])
        i = i + 1
        col = col + 1
      }
      let marker = marker_buf.to_string()
      // Consume rest of opening line
      while i < n && chars[i] != '\n' {
        i = i + 1
        col = col + 1
      }
      if i < n && chars[i] == '\n' {
        i = i + 1
        line = line + 1
        col = 1
      }
      let body_lines : Array[String] = []
      let mut found_end = false
      while i < n {
        let line_start = i
        while i < n && chars[i] != '\n' {
          i = i + 1
        }
        let mut line_end = i
        if line_end > line_start && chars[line_end - 1] == '\r' {
          line_end = line_end - 1
        }
        let current_line = slice_to_string(chars, line_start, line_end)
        let trimmed = current_line.trim().to_owned()
        if i < n && chars[i] == '\n' {
          i = i + 1
          line = line + 1
          col = 1
        }
        if trimmed == marker {
          found_end = true
          break
        }
        body_lines.push(current_line)
      }
      if !found_end {
        errors.push({
          message: "Unterminated heredoc (expected marker `" + marker + "`)",
          span: start_span,
        })
      }
      let body_buf = StringBuilder()
      for idx = 0; idx < body_lines.length(); idx = idx + 1 {
        if idx > 0 {
          body_buf.write_char('\n')
        }
        body_buf.write_string(body_lines[idx])
      }
      tokens.push({
        kind: Heredoc(marker, body_buf.to_string()),
        span: start_span,
      })
      tokens.push({ kind: Newline, span: Span::new(line, col), })
      continue
    }

    // Bare word (may include placeholders like `{$PORT}`, `{http.request.uri}`)
    let start_span = Span::new(line, col)
    let buf = StringBuilder()
    while i < n {
      let ch = chars[i]
      if is_horizontal_space(ch) || ch == '\n' {
        break
      }
      if ch == '\\' && i + 1 < n && chars[i + 1] == '\n' {
        // Line continuation
        i = i + 2
        line = line + 1
        col = 1
        break
      }
      buf.write_char(ch)
      i = i + 1
      col = col + 1
    }
    tokens.push({ kind: Word(buf.to_string()), span: start_span, })
  }

  tokens.push({ kind: Eof, span: Span::new(line, col), })
  { tokens, errors, }
}
