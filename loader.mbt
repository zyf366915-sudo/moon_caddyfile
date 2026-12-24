///|
/// Pure virtual-filesystem multi-file Caddyfile `import` loader.
/// Supports top-level and in-site file imports (`import sites/*.caddy`,
/// `import ./common/headers.caddy`), relative path normalization (`./`, `../`),
/// deterministic sorted glob expansion (`*`, `?`, `**`), and cycle detection.

///|
/// An in-memory file entry for deterministic multi-file loading without host IO.
#derive(Eq, Debug)
pub struct VirtualFile {
  path : String
  content : String
}

///|
pub fn VirtualFile::new(path : String, content : String) -> VirtualFile {
  { path, content, }
}

///|
/// Diagnostic produced during multi-file import resolution.
#derive(Eq, Debug)
pub struct FileImportError {
  kind : String
  path : String
  message : String
  span : Span
}

///|
/// Result of loading a root Caddyfile and recursively expanding file `import`s.
#derive(Eq, Debug)
pub struct LoadResult {
  caddyfile : Caddyfile
  loaded_files : Array[String]
  parse_errors : Array[ParseError]
  import_errors : Array[FileImportError]
}

///|
fn split_path_segments(path : String) -> Array[String] {
  let out : Array[String] = []
  let chars = chars_of(path)
  let n = chars.length()
  let mut start = 0
  for i = 0; i < n; i = i + 1 {
    if chars[i] == '/' || chars[i] == '\\' {
      if i > start {
        out.push(slice_to_string(chars, start, i))
      }
      start = i + 1
    }
  }
  if start < n {
    out.push(slice_to_string(chars, start, n))
  }
  out
}

///|
fn normalize_path(path : String) -> String {
  let segs = split_path_segments(path)
  let stack : Array[String] = []
  for seg in segs {
    if seg == "" || seg == "." {
      continue
    }
    if seg == ".." {
      if stack.length() > 0 && stack[stack.length() - 1] != ".." {
        ignore(stack.pop())
      } else {
        stack.push("..")
      }
    } else {
      stack.push(seg)
    }
  }
  let buf = StringBuilder()
  for i = 0; i < stack.length(); i = i + 1 {
    if i > 0 {
      buf.write_char('/')
    }
    buf.write_string(stack[i])
  }
  buf.to_string()
}

///|
/// Resolve `target` relative to the directory containing `base_file`.
pub fn resolve_import_path(base_file : String, target : String) -> String {
  if target.has_prefix("/") {
    return normalize_path(target)
  }
  let base_segs = split_path_segments(normalize_path(base_file))
  let dir_segs : Array[String] = []
  for i = 0; i + 1 < base_segs.length(); i = i + 1 {
    dir_segs.push(base_segs[i])
  }
  let buf = StringBuilder()
  for i = 0; i < dir_segs.length(); i = i + 1 {
    if i > 0 {
      buf.write_char('/')
    }
    buf.write_string(dir_segs[i])
  }
  if dir_segs.length() > 0 {
    buf.write_char('/')
  }
  buf.write_string(target)
  normalize_path(buf.to_string())
}

///|
fn match_segment_glob(
  pat : Array[Char],
  pi : Int32,
  txt : Array[Char],
  ti : Int32,
) -> Bool {
  if pi == pat.length() {
    return ti == txt.length()
  }
  if pat[pi] == '*' {
    // Match zero or more chars within a single path segment
    if match_segment_glob(pat, pi + 1, txt, ti) {
      return true
    }
    if ti < txt.length() {
      return match_segment_glob(pat, pi, txt, ti + 1)
    }
    return false
  }
  if ti < txt.length() && (pat[pi] == '?' || pat[pi] == txt[ti]) {
    return match_segment_glob(pat, pi + 1, txt, ti + 1)
  }
  false
}

///|
fn match_segments_glob(
  p_segs : Array[String],
  pi : Int32,
  t_segs : Array[String],
  ti : Int32,
) -> Bool {
  if pi == p_segs.length() {
    return ti == t_segs.length()
  }
  if p_segs[pi] == "**" {
    // Match zero or more directory segments
    if match_segments_glob(p_segs, pi + 1, t_segs, ti) {
      return true
    }
    if ti < t_segs.length() {
      return match_segments_glob(p_segs, pi, t_segs, ti + 1)
    }
    return false
  }
  if ti < t_segs.length() &&
    match_segment_glob(chars_of(p_segs[pi]), 0, chars_of(t_segs[ti]), 0) {
    return match_segments_glob(p_segs, pi + 1, t_segs, ti + 1)
  }
  false
}

///|
/// Match a normalized file path against a glob pattern (`*`, `?`, `**`).
pub fn match_file_glob(pattern : String, path : String) -> Bool {
  let p_segs = split_path_segments(normalize_path(pattern))
  let t_segs = split_path_segments(normalize_path(path))
  match_segments_glob(p_segs, 0, t_segs, 0)
}

///|
fn sort_strings_lex(items : Array[String]) -> Unit {
  let n = items.length()
  let mut i = 1
  while i < n {
    let cur = items[i]
    let mut j = i - 1
    while j >= 0 && items[j] > cur {
      items[j + 1] = items[j]
      j = j - 1
    }
    items[j + 1] = cur
    i = i + 1
  }
}

///|
fn find_matching_files(
  pattern : String,
  files : Array[VirtualFile],
) -> Array[VirtualFile] {
  let matched_paths : Array[String] = []
  for f in files {
    let norm = normalize_path(f.path)
    if match_file_glob(pattern, norm) && !stack_contains(matched_paths, norm) {
      matched_paths.push(norm)
    }
  }
  sort_strings_lex(matched_paths)
  let out : Array[VirtualFile] = []
  for mp in matched_paths {
    for f in files {
      if normalize_path(f.path) == mp {
        out.push({ path: mp, content: f.content, })
        break
      }
    }
  }
  out
}

///|
fn parse_directive_fragment(
  source : String,
) -> (Array[Directive], Array[ParseError]) {
  // Wrap a directive-only fragment inside a synthetic site block so the full
  // Caddyfile directive parser handles nested blocks, quotes, and heredocs cleanly.
  let wrapped = "__import_fragment__ {\n" + source + "\n}\n"
  let res = parse(wrapped)
  if res.caddyfile.sites.length() > 0 {
    (res.caddyfile.sites[0].directives, res.errors)
  } else {
    ([], res.errors)
  }
}

///|
fn expand_file_imports_in_directives(
  current_file : String,
  directives : Array[Directive],
  snippets : Array[Snippet],
  files : Array[VirtualFile],
  file_stack : Array[String],
  loaded_files : Array[String],
  parse_errors : Array[ParseError],
  import_errors : Array[FileImportError],
) -> Array[Directive] {
  let out : Array[Directive] = []
  for d in directives {
    if d.name == "import" && d.args.length() >= 1 {
      let target = d.args[0]
      // Snippet definitions take precedence over file imports (Caddy v2 rule)
      if find_snippet(snippets, target) is Some(_) {
        out.push(d)
        continue
      }
      let resolved_pat = resolve_import_path(current_file, target)
      let matches = find_matching_files(resolved_pat, files)
      if matches.length() == 0 {
        // Only emit a missing-file error if it looks like a file path or glob
        if target.contains("/") ||
          target.contains("\\") ||
          target.contains("*") ||
          target.contains(".") {
          import_errors.push({
            kind: "missing_file",
            path: resolved_pat,
            message: "No files matched `import " + target + "`",
            span: d.span,
          })
        }
        out.push(d)
        continue
      }
      let import_args : Array[String] = []
      for i = 1; i < d.args.length(); i = i + 1 {
        import_args.push(d.args[i])
      }
      for mf in matches {
        if stack_contains(file_stack, mf.path) {
          import_errors.push({
            kind: "import_cycle",
            path: mf.path,
            message: "Circular file import detected involving `" + mf.path + "`",
            span: d.span,
          })
          continue
        }
        if !stack_contains(loaded_files, mf.path) {
          loaded_files.push(mf.path)
        }
        file_stack.push(mf.path)
        let (frag_dirs, frag_errs) = parse_directive_fragment(mf.content)
        for pe in frag_errs {
          parse_errors.push(pe)
        }
        let substituted : Array[Directive] = []
        for fd in frag_dirs {
          substituted.push(substitute_directive(fd, import_args))
        }
        let nested = expand_file_imports_in_directives(
          mf.path,
          substituted,
          snippets,
          files,
          file_stack,
          loaded_files,
          parse_errors,
          import_errors,
        )
        ignore(file_stack.pop())
        for nd in nested {
          out.push(nd)
        }
      }
    } else {
      let expanded_block = expand_file_imports_in_directives(
        current_file,
        d.block,
        snippets,
        files,
        file_stack,
        loaded_files,
        parse_errors,
        import_errors,
      )
      out.push({
        name: d.name,
        args: d.args,
        block: expanded_block,
        span: d.span,
      })
    }
  }
  out
}

///|
fn load_top_level_file(
  file_path : String,
  content : String,
  files : Array[VirtualFile],
  file_stack : Array[String],
  loaded_files : Array[String],
  parse_errors : Array[ParseError],
  import_errors : Array[FileImportError],
  out_global : Ref[GlobalOptions?],
  out_snippets : Array[Snippet],
  out_sites : Array[SiteBlock],
) -> Unit {
  // Preprocess top-level `import <pattern>` lines so imported site files merge cleanly
  let lines : Array[String] = []
  let chars = chars_of(content)
  let n = chars.length()
  let mut idx = 0
  let mut line_num = 1
  let pending_imports : Array[(String, Span)] = []
  let mut brace_depth = 0

  while idx < n {
    let start = idx
    while idx < n && chars[idx] != '\n' {
      idx = idx + 1
    }
    let mut end = idx
    if end > start && chars[end - 1] == '\r' {
      end = end - 1
    }
    let raw_line = slice_to_string(chars, start, end)
    let trimmed = raw_line.trim().to_owned()
    if idx < n && chars[idx] == '\n' {
      idx = idx + 1
    }

    if brace_depth == 0 && trimmed.has_prefix("import ") {
      let rest_chars = chars_of(trimmed)
      let after_import = slice_to_string(rest_chars, 7, rest_chars.length())
        .trim()
        .to_owned()
      // Take first whitespace-delimited token as file/glob pattern
      let ac = chars_of(after_import)
      let mut tok_end = 0
      while tok_end < ac.length() && !is_horizontal_space(ac[tok_end]) {
        tok_end = tok_end + 1
      }
      let target = slice_to_string(ac, 0, tok_end)
      if target.length() > 0 {
        pending_imports.push((target, Span::new(line_num, 1)))
        lines.push("")
        line_num = line_num + 1
        continue
      }
    }

    // Track brace depth ignoring comments
    for c in trimmed {
      if c == '#' {
        break
      }
      if c == '{' {
        brace_depth = brace_depth + 1
      } else if c == '}' && brace_depth > 0 {
        brace_depth = brace_depth - 1
      }
    }
    lines.push(raw_line)
    line_num = line_num + 1
  }

  let cleaned_buf = StringBuilder()
  for i = 0; i < lines.length(); i = i + 1 {
    if i > 0 {
      cleaned_buf.write_char('\n')
    }
    cleaned_buf.write_string(lines[i])
  }

  let parsed = parse(cleaned_buf.to_string())
  for pe in parsed.errors {
    parse_errors.push(pe)
  }
  match (out_global.val, parsed.caddyfile.global_options) {
    (None, Some(g)) => out_global.val = Some(g)
    _ => ()
  }
  for sn in parsed.caddyfile.snippets {
    out_snippets.push(sn)
  }

  // Recursively load top-level imported files
  for imp in pending_imports {
    let (target, span) = imp
    let resolved_pat = resolve_import_path(file_path, target)
    let matches = find_matching_files(resolved_pat, files)
    if matches.length() == 0 {
      import_errors.push({
        kind: "missing_file",
        path: resolved_pat,
        message: "No files matched top-level `import " + target + "`",
        span,
      })
      continue
    }
    for mf in matches {
      if stack_contains(file_stack, mf.path) {
        import_errors.push({
          kind: "import_cycle",
          path: mf.path,
          message: "Circular top-level file import detected involving `" +
          mf.path +
          "`",
          span,
        })
        continue
      }
      if !stack_contains(loaded_files, mf.path) {
        loaded_files.push(mf.path)
      }
      file_stack.push(mf.path)
      load_top_level_file(
        mf.path,
        mf.content,
        files,
        file_stack,
        loaded_files,
        parse_errors,
        import_errors,
        out_global,
        out_snippets,
        out_sites,
      )
      ignore(file_stack.pop())
    }
  }

  // Expand in-site file imports for sites declared in this file
  for site in parsed.caddyfile.sites {
    let expanded_dirs = expand_file_imports_in_directives(
      file_path,
      site.directives,
      out_snippets,
      files,
      file_stack,
      loaded_files,
      parse_errors,
      import_errors,
    )
    out_sites.push({
      addresses: site.addresses,
      directives: expanded_dirs,
      span: site.span,
    })
  }
}

///|
/// Load an entry Caddyfile from a virtual filesystem, recursively expanding both
/// top-level (`import sites/*.caddy`) and in-site (`import ./common/headers.caddy`)
/// file imports with deterministic glob ordering and cycle detection.
pub fn load_with_imports(
  entry_path : String,
  files : Array[VirtualFile],
) -> LoadResult {
  let norm_entry = normalize_path(entry_path)
  let loaded_files : Array[String] = []
  let parse_errors : Array[ParseError] = []
  let import_errors : Array[FileImportError] = []
  let out_global : Ref[GlobalOptions?] = Ref(None)
  let out_snippets : Array[Snippet] = []
  let out_sites : Array[SiteBlock] = []

  let mut entry_content : String? = None
  for f in files {
    if normalize_path(f.path) == norm_entry {
      entry_content = Some(f.content)
      break
    }
  }

  match entry_content {
    None =>
      import_errors.push({
        kind: "missing_entry",
        path: norm_entry,
        message: "Entry Caddyfile `" + norm_entry + "` not found",
        span: Span::new(1, 1),
      })
    Some(content) => {
      loaded_files.push(norm_entry)
      let file_stack : Array[String] = [norm_entry]
      load_top_level_file(
        norm_entry, content, files, file_stack, loaded_files, parse_errors, import_errors,
        out_global, out_snippets, out_sites,
      )
    }
  }

  {
    caddyfile: {
      global_options: out_global.val,
      snippets: out_snippets,
      sites: out_sites,
    },
    loaded_files,
    parse_errors,
    import_errors,
  }
}
