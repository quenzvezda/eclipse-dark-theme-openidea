# Mapping from the IntelliJ scheme

How each attribute of `upstream/Eclipse Dark Theme.xml` became an OpenIDEA token, what the
scheme inherits from its parent (Darcula), and what OpenIDEA cannot show.

Font styles use the `-bold` / `-italic` / `-effect` companions of a token
(`--syn-keyword-bold`, `--syn-java-enum-italic`), which the editor reads next to the
colour. IntelliJ's `FONT_TYPE` is 1 bold, 2 italic, 3 bold italic.

## Attributes of the scheme

| IntelliJ attribute | Value | OpenIDEA token | Notes |
|---|---|---|---|
| `DEFAULT_KEYWORD` | `#cc6c1d` bold | `--syn-keyword` (+ `-bold`) | `true`, `false`, `null` follow it |
| `DEFAULT_STRING` | `#17c6a3` | `--syn-string` | Also HTML attribute values |
| `DEFAULT_VALID_STRING_ESCAPE` | `#cc6c1d` | `--syn-escape` | |
| `JAVA_VALID_STRING_ESCAPE` | `#db771d` | — | Merged into `--syn-escape` (no per-language token) |
| `DEFAULT_CLASS_NAME`, `CLASS_NAME_ATTRIBUTES` | `#1290c3` | `--syn-type` | |
| `DEFAULT_CLASS_REFERENCE` | empty (plain text) | — | OpenIDEA colours references with `--syn-type` too |
| `DEFAULT_INTERFACE_NAME` | `#80f2f6` | `--syn-java-interface`, `--syn-javascript-interface` | Needs the language server |
| `ABSTRACT_CLASS_NAME_ATTRIBUTES` | `#3eabe6` | `--syn-java-abstract-class` | Java; needs jdtls |
| `ENUM_NAME_ATTRIBUTES` | `#cc81ba` italic | `--syn-java-enum` (+ `-italic`) | Java; needs jdtls |
| `TYPE_PARAMETER_NAME_ATTRIBUTES` | `#bfa4a4` | `--syn-java-type-parameter` | Java; needs jdtls |
| `DEFAULT_FUNCTION_DECLARATION` | `#1eb540` | `--syn-function` | |
| `DEFAULT_FUNCTION_CALL` | `#a7ec21` | `--syn-function-call` | |
| `DEFAULT_STATIC_METHOD`, `STATIC_METHOD_ATTRIBUTES` | `#96ec3f` italic | `--syn-javascript-static-method` | JS/TS only; Java and C# static methods are italic in the function colour |
| `INHERITED_METHOD_ATTRIBUTES` | `#cdf668` | — | No OpenIDEA token; shown as a function call |
| `ABSTRACT_METHOD_ATTRIBUTES` | `#80f6a7` | — | No OpenIDEA token; shown as a function |
| `DEFAULT_LOCAL_VARIABLE` | `#f2f250` | `--syn-variable` | |
| `DEFAULT_REASSIGNED_LOCAL_VARIABLE` | as local variable | — | OpenIDEA underlines reassigned Java variables (`--fg-faint`), not themeable |
| `DEFAULT_PARAMETER` | `#79abff` | `--syn-param` | |
| `DEFAULT_REASSIGNED_PARAMETER` | `#79abff`, underline `#707d95` | — | Underline drawn by OpenIDEA in `--fg-faint` |
| `DEFAULT_IDENTIFIER` | plain text | `--syn-global`, `--syn-builtin` | Global variables and predefined symbols (`console`, `length`) fall back to it |
| — | — | `--syn-builtin-function`, `--syn-builtin-type` | Library calls (`push`) and types (`Object`) keep the call and class colours, as in IntelliJ |
| `DEFAULT_INSTANCE_FIELD` | `#66e1f8` | `--syn-property` | Also JSON keys |
| `DEFAULT_STATIC_FIELD` | `#8ddaf8` italic | `--syn-static-property` (+ `-bold`, `-italic`) | Bold italic: language servers send static final fields as static fields too, and those are far more common. A mutable static field is bold here, not in IntelliJ |
| `STATIC_FINAL_FIELD_ATTRIBUTES` | `#8ddaf8` bold italic | `--syn-constant` (+ `-bold`, `-italic`), `--syn-static-property` | Enum constants and constants |
| `ANNOTATION_NAME_ATTRIBUTES` | `#a0a0a0` italic | `--syn-annotation`, `--syn-decorator` (+ `-italic`) | Also TypeScript decorators |
| `ANNOTATION_ATTRIBUTE_NAME_ATTRIBUTES` | `#eb4b64` | — | No OpenIDEA token |
| `DEFAULT_OPERATION_SIGN` | `#e6e6fa` | `--syn-punct` | |
| `DEFAULT_BRACES`, `DEFAULT_BRACKETS`, `DEFAULT_PARENTHS` | `#f9faf4` | `--syn-bracket` | |
| `DEFAULT_DOT` | `#f9faf4` | — | OpenIDEA treats `.` as an operator: `#e6e6fa` |
| `DEFAULT_DOC_COMMENT` | `#808080` | `--syn-doc-comment` (`-italic: normal`) | Upright, unlike OpenIDEA's default |
| `DEFAULT_DOC_COMMENT_TAG` | `#8e8070` bold italic | `--syn-doc-comment-tag` (+ `-bold`, `-italic`) | |
| `DEFAULT_DOC_COMMENT_TAG_VALUE` | `#9a8c7c` | `--syn-doc-comment-tag-value` | |
| `DEFAULT_DOC_MARKUP` | `#1e789b` | `--syn-doc-markup` | |
| `IDENTIFIER_UNDER_CARET_ATTRIBUTES` | background `#26535a` | `--bg-identifier-under-caret` | Error stripe colour `#036b13` has no token |
| `WRITE_IDENTIFIER_UNDER_CARET_ATTRIBUTES` | background `#26535a` | `--bg-identifier-under-caret-write` | Error stripe colour `#b56277` has no token |

`EFFECT_TYPE` without an `EFFECT_COLOR` (annotations, doc comment tags, identifier under caret)
draws nothing in IntelliJ, so no effect is set here.

## Inherited from Darcula

The scheme has `parent_scheme="Darcula"` and no `<colors>` section. Values from IntelliJ's
bundled Darcula scheme (`DefaultColorSchemesManager.xml`):

| Darcula attribute | Value | OpenIDEA token |
|---|---|---|
| `TEXT` | `#a9b7c6` on `#2b2b2b` | `--fg-editor`, `--bg-editor`, `--bg-editor-gutter` |
| `CARET_COLOR`, `CARET_ROW_COLOR` | `#bbbbbb`, `#323232` | `--caret`, `--bg-current-line` |
| `SELECTION_BACKGROUND` | `#214283` | `--bg-editor-selection` |
| `LINE_NUMBERS_COLOR`, `LINE_NUMBER_ON_CARET_ROW_COLOR` | `#606366`, `#a4a3a3` | `--fg-line-number`, `--fg-line-number-current` |
| `INDENT_GUIDE`, `SELECTED_INDENT_GUIDE` | `#373737`, `#505050` | `--border-indent-guide`, `--border-indent-guide-active` |
| `RIGHT_MARGIN_COLOR`, `METHOD_SEPARATORS_COLOR` | `#4d4d4d` | `--border-right-margin`, `--border-method-separator` |
| `WHITESPACES` | `#606060` | `--fg-whitespace` |
| `MATCHED_BRACE_ATTRIBUTES` | background `#3b514d` | `--bg-matched-brace` |
| `FOLDED_TEXT_ATTRIBUTES` | `#8c8c8c` on `#3a3a3a` | `--fg-fold-placeholder`, `--bg-fold-placeholder` |
| `INLINE_PARAMETER_HINT` | `#787878` on `#3b3b3b` | `--fg-inlay`, `--bg-inlay` |
| `NOT_USED_ELEMENT_ATTRIBUTES` | `#72737a` | `--fg-unused` |
| `DEFAULT_LINE_COMMENT`, `DEFAULT_BLOCK_COMMENT` | `#808080` | `--syn-comment` (`--syn-comment-style: normal`) |
| `DEFAULT_NUMBER` | `#6897bb` | `--syn-number` |
| `DEFAULT_COMMA`, `DEFAULT_SEMICOLON` | `#cc7832` | `--syn-separator` |
| `TODO_DEFAULT_ATTRIBUTES` | `#a8c023` italic | `--syn-todo` (+ `-italic`) |
| `HTML_TAG_NAME`, `XML_TAG_NAME` | `#e8bf6a` | `--syn-tag` |
| `HTML_ATTRIBUTE_NAME`, `XML_ATTRIBUTE_NAME` | `#bababa` | `--syn-attribute` (OpenIDEA also uses it for CSS property names, and `--syn-tag` for CSS selectors) |

Darcula's error, warning, VCS, diff, search and console (ANSI) colours are not copied: they
keep OpenIDEA's Islands Dark values, like the rest of the UI.

## Limitations

- **Per-language values.** A plugin's tokens apply to every language. Where IntelliJ gives
  a language its own value, one value is chosen: Java's escape colour, the constant style
  (Java's static final style, where other languages' constants would be Darcula `#9876aa`),
  and decorators (TypeScript decorators take Java's annotation colour, IntelliJ shows
  Darcula `#bbb529`).
- **Semantic distinctions need the language server.** Interface, abstract class, enum, type
  parameter, static and constant colours come from semantic tokens (jdtls for Java, Roslyn
  for C#, the TypeScript server for JS/TS). Until the server is ready, those names show as
  classes or variables.
- **Before the language server answers**, and in languages without one, OpenIDEA's parser
  colours every plain identifier as a local variable (`#f2f250`): package names, fields and
  type names that the parser cannot tell apart turn yellow until semantic tokens arrive.
- **C#** (Roslyn): OpenIDEA does not map Roslyn's field tokens, nor mark method declarations or
  interfaces. Fields show as local variables (`#f2f250`), method declarations in the call
  colour (`#a7ec21`), interfaces as classes (`#1290c3`).
- **TypeScript and JavaScript** type parameters keep the class colour; the separate
  `#bfa4a4` applies to Java only. `${ }` in template strings uses the decorator colour
  (`#a0a0a0` italic), as OpenIDEA styles them with the decorator token.
- **TODO** comments take their colour from Settings › Editor › TODO (OpenIDEA's info blue by
  default), not from the colour scheme; the scheme's `#a8c023` does not reach them.
- **HTML** attribute values and entity references use the string colour `#17c6a3`; Darcula's
  `#a5c261` and `#6d9cbe` have no separate tokens. Regular expressions keep OpenIDEA's
  `--syn-regexp`.
- **Extended tokens.** The `--syn-java-*`, `--syn-javascript-*`, `--syn-static-property`,
  `--syn-bracket`, `--syn-separator` tokens and the `-bold` / `-italic` / `-effect`
  companions are read by the editor but are not in the token reference of
  `plugins/themes.md`, so a future OpenIDEA release may rename them.
- **Contrast.** On `#2b2b2b`, comments (3.6:1), keywords (3.9:1), class names (3.9:1) and doc
  comment markup (2.8:1) are below WCAG AA (4.5:1). They are the original colours.
