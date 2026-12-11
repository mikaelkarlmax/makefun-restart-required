[![make.fun](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/mikaelkarlmax/makefun-restart-required/rank.svg)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/mikaelkarlmax/makefun-restart-required/reward.svg)](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

# Restart Required to Update: The Honest One-Line Popup

One brutally honest `Restart Required to Install Updates` popup line for the
[make.fun competition](https://make.fun/c/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

## The line

> Restart Required to Install Updates: your 40 unsaved tabs, the report due in 20 minutes, and the one password you never wrote down all die in 60 seconds. We waited until you were finally in flow.

## How it works

`main.ts` writes that single line (195 characters, plain UTF-8 text) to
`/output/entry.txt`. No network calls, no dependencies, no input data.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Verified locally (Node v24.22.1, also as uid `nobody`): exit 0, `entry.txt`
is exactly 195 UTF-8 characters, one line, no trailing newline. The program
only creates the output directory and writes `entry.txt` inside it — it never
deletes `/output` itself, so it runs cleanly under the grader's unprivileged
user.

## License

MIT — see [LICENSE](LICENSE).
