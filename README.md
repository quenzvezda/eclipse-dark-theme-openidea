# Eclipse Dark Theme for OpenIDEA

An [OpenIDEA](https://github.com/l0ng-ai/openidea) theme plugin with the **Eclipse Dark Theme**
editor colour scheme, ported from the IntelliJ IDEA scheme by Hannes Schneidermayer
([intellij-color-scheme-eclipse-dark-theme](https://github.com/schneidermayer/intellij-color-scheme-eclipse-dark-theme)).

It changes the editor colours only: the rest of the IDE keeps OpenIDEA's Islands Dark look.
The editor shows the scheme as IntelliJ IDEA does, on its Darcula base (`#2b2b2b`), including
its semantic colours: interfaces, abstract classes, enums, type parameters, static and
constant fields, parameters, local variables, method declarations and calls.

![Java in OpenIDEA with the Eclipse Dark Theme](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/java-1.png)

## Examples

Screenshots from OpenIDEA 0.1.57 with the files in [`samples/`](samples), language servers
running (jdtls, Roslyn, typescript-language-server).

| Java: interface, enum, record, static members | TypeScript |
|---|---|
| ![Java](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/java-2.png) | ![TypeScript](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/typescript.png) |
| **JavaScript** | **C#** |
| ![JavaScript](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/javascript.png) | ![C#](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/csharp.png) |
| **HTML** | **CSS** |
| ![HTML](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/html.png) | ![CSS](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/css.png) |
| **JSON** | **Settings › Plugins** |
| ![JSON](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/json.png) | ![Settings › Plugins](https://raw.githubusercontent.com/quenzvezda/eclipse-dark-theme-openidea/main/docs/screenshots/settings-plugins.png) |

The semantic colours (interface, enum, static, parameter) need the language server; the
colours are the same as in IntelliJ IDEA with this scheme, apart from the differences
listed [below](#what-differs-from-intellij-idea).

A theme plugin is data only: no code, no WebAssembly, no capabilities.

```
eclipse-dark-theme-openidea/
├─ plugin.toml                       # manifest
├─ themes/
│  ├─ eclipse-dark.theme.json        # UI theme: kind "dark", Islands Dark tokens kept
│  └─ eclipse-dark.scheme.json       # editor colour scheme, each value commented with its IntelliJ key
├─ docs/MAPPING.md                   # every IntelliJ attribute and what became of it
├─ samples/                          # Java, C#, JavaScript, TypeScript, HTML, CSS, JSON test files
└─ upstream/                         # the unmodified IntelliJ scheme, for reference
```

## Install

From the marketplace (once listed): **Settings › Plugins › Available**, search for
*Eclipse Dark Theme*.

From a package or the source folder:

1. **Settings › Plugins**, gear menu › **Install Plugin from Disk…**, and pick this folder
   (or **Install Plugin from Package File…** and pick the `.oiplugin`).
2. Choose **Eclipse Dark Theme** in **Settings › Appearance › Theme**, or press **Apply**
   next to it in Settings › Plugins.

**Use Default Theme** in Settings › Plugins goes back to the built-in theme.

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

Put (or link) this folder in `<project>/.openidea/plugins/` of an open project, for example
the `samples` folder, to load it as a *dev* plugin; **Reload** in Settings › Plugins picks up
edits. Check the package as installing would:

```sh
openidea-plugin check .
```

`openidea-plugin` comes with OpenIDEA releases (`openidea-plugin-linux-x86_64.gz`) or
`cargo install --locked --git https://github.com/l0ng-ai/openidea ide-host --bin openidea-plugin`.

## Licence

GPL-3.0-only, like the IntelliJ scheme it is ported from. See [LICENSE](LICENSE) and
[NOTICE](NOTICE) for the original author, the upstream version and the changes made.
