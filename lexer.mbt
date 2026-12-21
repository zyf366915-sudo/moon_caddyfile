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

    // Heredoc: <<MARKER\n...\n[indent]MARKER[ trailing tokens]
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
      let marker_len = chars_of(marker).length()
      // Consume trailing whitespace/comments on the opening line up to '\n'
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
      let mut closing_indent = ""
      while i < n {
        let line_start = i
        while i < n && chars[i] != '\n' {
          i = i + 1
        }
        let mut line_end = i
        if line_end > line_start && chars[line_end - 1] == '\r' {
          line_end = line_end - 1
        }
        // Measure leading horizontal whitespace on this line
        let mut ws_end = line_start
        while ws_end < line_end && is_horizontal_space(chars[ws_end]) {
          ws_end = ws_end + 1
        }
        let rest = slice_to_string(chars, ws_end, line_end)
        let is_closing = if marker_len > 0 && rest.has_prefix(marker) {
          let after_idx = ws_end + marker_len
          if after_idx >= line_end {
            true
          } else {
            let next_ch = chars[after_idx]
            is_horizontal_space(next_ch) ||
            next_ch == '#' ||
            next_ch == '{' ||
            next_ch == '}'
          }
        } else {
          false
        }
        if is_closing {
          found_end = true
          closing_indent = slice_to_string(chars, line_start, ws_end)
          // Position lexer immediately after MARKER so trailing tokens (e.g. `HTML 200`)
          // on the closing line are lexed as arguments of the same directive!
          i = ws_end + marker_len
          col = ws_end - line_start + marker_len + 1
          break
        }
        let current_line = slice_to_string(chars, line_start, line_end)
        body_lines.push(current_line)
        if i < n && chars[i] == '\n' {
          i = i + 1
          line = line + 1
          col = 1
        }
      }
      if !found_end {
        errors.push({
          message: "Unterminated heredoc (expected marker `" + marker + "`)",
          span: start_span,
        })
      }
      let indent_len = chars_of(closing_indent).length()
      let body_buf = StringBuilder()
      for idx = 0; idx < body_lines.length(); idx = idx + 1 {
        if idx > 0 {
          body_buf.write_char('\n')
        }
        let raw_line = body_lines[idx]
        if indent_len > 0 && raw_line.has_prefix(closing_indent) {
          let lc = chars_of(raw_line)
          body_buf.write_string(slice_to_string(lc, indent_len, lc.length()))
        } else {
          body_buf.write_string(raw_line)
        }
      }
      tokens.push({
        kind: Heredoc(marker, body_buf.to_string()),
        span: start_span,
      })
      continue
    }

    // Line continuation: `\` followed by optional horizontal space and newline (`\n` or `\r\n`)
    if c == '\\' {
      let mut k = i + 1
      while k < n && is_horizontal_space(chars[k]) {
        k = k + 1
      }
      if k < n && chars[k] == '\n' {
        i = k + 1
        line = line + 1
        col = 1
        continue
      }
    }

    // Bare word (may include placeholders like `{$PORT}`, `{http.request.uri}`)
    let start_span = Span::new(line, col)
    let buf = StringBuilder()
    while i < n {
      let ch = chars[i]
      if is_horizontal_space(ch) || ch == '\n' {
        break
      }
      if ch == '\\' &&
        i + 1 < n &&
        (
          chars[i + 1] == '\n' ||
          (chars[i + 1] == '\r' && i + 2 < n && chars[i + 2] == '\n')
        ) {
        // Line continuation at end of word
        if chars[i + 1] == '\r' {
          i = i + 3
        } else {
          i = i + 2
        }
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
