# Eclipse Dark Theme for OpenIDEA

The **Eclipse Dark Theme** editor colour scheme for [OpenIDEA](https://github.com/l0ng-ai/openidea),
ported from the IntelliJ IDEA scheme by Hannes Schneidermayer
([intellij-color-scheme-eclipse-dark-theme](https://github.com/schneidermayer/intellij-color-scheme-eclipse-dark-theme)).

It changes the editor only: the rest of the IDE keeps OpenIDEA's Islands Dark look. The editor
shows the scheme as IntelliJ IDEA does, on its Darcula base, with its semantic colours for
interfaces, abstract classes, enums, type parameters, static and constant fields, parameters,
local variables, and method declarations and calls.

![Java in OpenIDEA with the Eclipse Dark Theme](docs/screenshots/java-1.png)

## Install

From the marketplace (once listed): **Settings › Plugins › Marketplace**, search for
*Eclipse Dark Theme*, and install it.

From a release package or this folder: **Settings › Plugins**, gear menu ›
**Install Plugin from Package File…** and pick the `.oiplugin` from the
[releases](https://github.com/quenzvezda/eclipse-dark-theme-openidea/releases), or
**Install Plugin from Disk…** and pick this folder.

Then, in **Settings › Plugins › Installed**, select *Eclipse Dark Theme* and press **Apply**
next to the theme. **Use Default Theme** in the same place goes back to the built-in theme.

## Palette

| Element | Colour | Element | Colour |
|---|---|---|---|
| Background | `#2b2b2b` | Text | `#a9b7c6` |
| Keyword (bold) | `#cc6c1d` | String | `#17c6a3` |
| Number | `#6897bb` | Comment | `#808080` |
| Class | `#1290c3` | Interface | `#80f2f6` |
| Abstract class | `#3eabe6` | Enum (italic) | `#cc81ba` |
| Type parameter | `#bfa4a4` | Annotation (italic) | `#a0a0a0` |
| Method declaration | `#1eb540` | Method call | `#a7ec21` |
| Local variable | `#f2f250` | Parameter | `#79abff` |
| Field | `#66e1f8` | Static field, constant (bold italic) | `#8ddaf8` |
| Operator | `#e6e6fa` | Brackets | `#f9faf4` |
| Javadoc tag (bold italic) | `#8e8070` | HTML tag / attribute | `#e8bf6a` / `#bababa` |

Every value, and where it comes from, is in [docs/MAPPING.md](docs/MAPPING.md).

## Examples

OpenIDEA 0.1.57 with the files in [`samples/`](samples) and their language servers running
(jdtls, Roslyn, typescript-language-server).

<details>
<summary><b>Java</b>: interface, enum, record, static members</summary>

![Java: interface, enum, record, static members](docs/screenshots/java-2.png)

</details>

<details>
<summary><b>TypeScript</b></summary>

![TypeScript](docs/screenshots/typescript.png)

</details>

<details>
<summary><b>JavaScript</b></summary>

![JavaScript](docs/screenshots/javascript.png)

</details>

<details>
<summary><b>C#</b></summary>

![C#](docs/screenshots/csharp.png)

</details>

<details>
<summary><b>HTML</b></summary>

![HTML](docs/screenshots/html.png)

</details>

<details>
<summary><b>CSS</b></summary>

![CSS](docs/screenshots/css.png)

</details>

<details>
<summary><b>JSON</b></summary>

![JSON](docs/screenshots/json.png)

</details>

<details>
<summary><b>Settings › Plugins</b></summary>

![Settings › Plugins](docs/screenshots/settings-plugins.png)

</details>

## What differs from IntelliJ IDEA

OpenIDEA has no separate colour for some of the scheme's attributes. The main differences
(details in [docs/MAPPING.md](docs/MAPPING.md)):

- Inherited methods (`#cdf668`), abstract methods (`#80f6a7`) and annotation attribute names
  (`#eb4b64`) are shown as ordinary method calls, declarations and identifiers.
- Static methods in Java and C# are italic in the method colour, not `#96ec3f`
  (JavaScript and TypeScript static methods do get it).
- Static fields are bold italic like static final fields (language servers send both the same
  way), so a mutable static field is bold here and not in IntelliJ.
- Java's own escape colour, the `.` colour and the HTML attribute value colour are merged
  into the general escape, operator and string colours.
- Reassigned variables and parameters get OpenIDEA's own faint underline.
- Semantic colours appear once the language server (jdtls, Roslyn, TypeScript) is running;
  until then plain identifiers show in the local variable colour.
- In C#, OpenIDEA shows fields as local variables, method declarations as calls and
  interfaces as classes.
- TODO comments use the colour set in Settings › Editor › TODO.
- Comments, keywords and class names are below WCAG AA contrast on `#2b2b2b`, as in the
  original scheme.

The scheme uses editor tokens beyond the documented token reference (for example
`--syn-java-interface`, `--syn-keyword-bold`); a future OpenIDEA release may rename them.

## Develop

A theme plugin is data only: no code, no WebAssembly, no capabilities.

```
eclipse-dark-theme-openidea/
├─ plugin.toml                       # manifest
├─ themes/
│  ├─ eclipse-dark.theme.json        # UI theme: kind "dark", Islands Dark tokens kept
│  └─ eclipse-dark.scheme.json       # editor colour scheme, each value commented with its IntelliJ key
├─ docs/                             # MAPPING.md and the screenshots
├─ samples/                          # Java, C#, JavaScript, TypeScript, HTML, CSS, JSON test files
└─ upstream/                         # the unmodified IntelliJ scheme, for reference
```

Put (or link) this folder in `<project>/.openidea/plugins/` of an open project, for example
the `samples` folder, to load it as a *dev* plugin. **Reload** in Settings › Plugins picks up
edits; press **Use Default Theme** and **Apply** again afterwards, as the reload leaves the
editor on the built-in colours. Check the package as installing would:

```sh
openidea-plugin check .
```

`openidea-plugin` comes with OpenIDEA releases (`openidea-plugin-linux-x86_64.gz`) or
`cargo install --locked --git https://github.com/l0ng-ai/openidea ide-host --bin openidea-plugin`.

## Licence

GPL-3.0-only, like the IntelliJ scheme it is ported from. See [LICENSE](LICENSE) and
[NOTICE](NOTICE) for the original author, the upstream version and the changes made.
