<p align="center">
  <img src="assets/logo.svg" width="509" alt="Kara &amp; Wang — KarawangDev Languages" />
  <br />
  <sub>Unified entry point for <a href="https://github.com/karawangdev/kara"><b>Kara (<code>.kr</code>)</b></a> &amp; <a href="https://github.com/karawangdev/wang"><b>Wang (<code>.wg</code>)</b></a> by <a href="https://github.com/karawangdev">KarawangDev</a></sub>
</p>

# `kw` — KarawangDev Language Launcher

A tiny zero-dependency POSIX `sh` entry point that dispatches `.wg` files to **[`wangc`](https://github.com/karawangdev/wang)** and `.kr` files to **[`karac`](https://github.com/karawangdev/kara)** — keeping both compilers small, fast, and independent.

## Sister Languages

| Language | Ext | Compiler | Focus |
| :--- | :---: | :---: | :--- |
| [**Kara**](https://github.com/karawangdev/kara) | `.kr` | `karac` | Declarative DSL for industrial automation, agriculture & edge AI (`C99` + Arduino/ESP32 `.ino`) |
| [**Wang**](https://github.com/karawangdev/wang) | `.wg` | `wangc` | General-purpose language for fast CLI tools, automation scripts & tiny single-binary utilities (`C99`) |

## Install

One-line install for Linux & macOS (builds `wangc` + `karac` + `kw` into `~/.local/bin`, requires `cc` and `git`):

```bash
curl -fsSL https://raw.githubusercontent.com/karawangdev/kw/main/install.sh | sh
```

## Usage

```sh
kw --version                          # show installed wangc & karac versions
kw doctor                             # check both toolchains
kw check app.wg                       # -> wangc check app.wg
kw check greenhouse.kr                # -> karac check greenhouse.kr
kw outline --json greenhouse.kr       # -> karac outline --json greenhouse.kr
kw sim --json greenhouse.kr           # Kara-only -> karac
kw run / test / lsp / cache ...       # Wang-only -> wangc
kw init --cli my_app                  # scaffold a Wang project
kw init --iot greenhouse              # scaffold a Kara rule (irigasi|greenhouse|plc-factory)
```

## License

MIT — see [LICENSE](LICENSE).
