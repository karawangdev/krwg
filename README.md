<p align="center">
  <img src="assets/logo.svg" width="509" alt="Kara &amp; Wang — KarawangDev Languages" />
  <br />
  <sub>Unified entry point for <a href="https://github.com/karawangdev/kara"><b>Kara (<code>.kr</code>)</b></a> &amp; <a href="https://github.com/karawangdev/wang"><b>Wang (<code>.wg</code>)</b></a> by <a href="https://github.com/karawangdev">KarawangDev</a></sub>
</p>

# `krwg` (`kw`) — KarawangDev Language Launcher

A tiny zero-dependency POSIX `sh` entry point (usable as **`krwg`** or **`kw`**) that dispatches `.wg` files to **[`wangc`](https://github.com/karawangdev/wang)** and `.kr` files to **[`karac`](https://github.com/karawangdev/kara)** — keeping both compilers small, fast, and independent.

## Sister Languages

| Language | Ext | Compiler | Focus |
| :--- | :---: | :---: | :--- |
| [**Kara**](https://github.com/karawangdev/kara) | `.kr` | `karac` | Declarative DSL for industrial automation, agriculture & edge AI (`C99` + Arduino/ESP32 `.ino`) |
| [**Wang**](https://github.com/karawangdev/wang) | `.wg` | `wangc` | General-purpose language for fast CLI tools, automation scripts & tiny single-binary utilities (`C99`) |

## Install

Via Homebrew (installs `wangc`, `karac`, `krwg`, and alias `kw`):

```bash
brew install karawangdev/tap/krwg
```

Or one-line install for Linux & macOS (installs `wangc`, `karac`, `krwg`, and alias `kw` into `~/.local/bin`, requires `cc` and `git`):

```bash
curl -fsSL https://raw.githubusercontent.com/karawangdev/krwg/main/install.sh | sh
```

## Usage

Both **`krwg`** and **`kw`** work identically:

```sh
krwg --version                        # or: kw --version
krwg doctor                           # check both toolchains
kw check app.wg                       # -> wangc check app.wg
kw check greenhouse.kr                # -> karac check greenhouse.kr
kw outline --json greenhouse.kr       # -> karac outline --json greenhouse.kr
kw sim --json greenhouse.kr           # Kara-only -> karac
kw run / test / fuzz / lsp / cache ... # Wang-only -> wangc
kw init --cli my_app                  # scaffold a Wang project
kw init --iot greenhouse              # scaffold a Kara rule (irigasi|greenhouse|plc-factory)
```

## Package Manager (`kw install`)

`krwg` (`kw`) doubles as a lightweight, zero-dependency package manager backed by [`registry.txt`](registry.txt):

```sh
kw list                               # list all packages & installed status
kw search media                       # search registry
kw info mdlp                          # inspect package details
kw install mdlp                       # clone & build into ~/.local/bin/mdlp
kw install https://github.com/u/repo  # install any Wang repo from GitHub
kw update mdlp                        # pull & rebuild package (or omit name for all)
kw uninstall mdlp                     # remove installed binary & cache
```

## VS Code Extension (`.wg` & `.kr`)

Unified syntax highlighting for both **Wang** (`.wg`) and **Kara** (`.kr`) lives in [`editors/vscode`](editors/vscode). Copy or symlink it to `~/.vscode/extensions/krwg-lang`.

## End-to-End Demo: Kara → Wang Telemetry

Pipe JSON telemetry from a compiled **Kara** rule directly into a **Wang** CLI monitor:

```sh
kw build greenhouse.kr -o gh
./gh 20 0.92 --json --loop 5 | kw run examples/e2e_telemetry.wg
```

## License

MIT — see [LICENSE](LICENSE).
