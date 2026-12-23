# hacker-card

A tiny, zero-dependency Node.js CLI that prints a styled terminal **Hacker Card** for [`@sethacked`](https://x.com/setHacked). Built for the **setHacked Tutorial Jam**.

The card includes a `setHacked` ASCII banner, a short bio, the current stack, a favorite command, and links.

## Run it

Requires Node.js 14 or newer. There are no npm dependencies to install.

```bash
# from a clone of this repo
node ./bin/hacker-card.js
npm start

# or run it directly from GitHub
npx github:jasondotsetHacked/hacker-card
```

Pass flags after `--` when using `npm start` or `npx`:

```bash
npm start -- --compact
npx github:jasondotsetHacked/hacker-card -- --json
```

## Flags

| Flag | Description |
| --- | --- |
| `--compact` | Print a compact card without the ASCII banner |
| `--json` | Print all card fields as pretty-printed JSON |
| `--no-color` | Disable ANSI colors |
| `-h`, `--help` | Show usage and available flags |

ANSI colors are also disabled when the `NO_COLOR` environment variable is set.

## Sample output

Default card (`--no-color`):

```
                    _   _            _            _
                ___| |_| |_  __ _ __| |_____  __| |
                (_-<  _| ' \/ _` / _| / / -_)/ _` |
                /__/\__|_||_\__,_\__|_\_\___|\__,_|
                    Tutorial Jam  ·  Hacker Card

╭──────────────────────────────────────────────────────────────────╮
│                                                                  │
│  Jason  @sethacked                                               │
│  Founder of setHacked                                            │
│                                                                  │
│  Jason (@sethacked), founder of setHacked — building AI,         │
│  automation, and software projects from idea to finish.          │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Stack                                                           │
│  TypeScript · Node.js · React · Next.js · AWS · AI Agents & MCP  │
│                                                                  │
│  Favorite command                                                │
│  $ git status                                                    │
│                                                                  │
│  Links                                                           │
│  https://sethacked.com                                           │
│  https://x.com/setHacked                                         │
│  https://github.com/jasondotsetHacked/hacker-card                │
│                                                                  │
╰──────────────────────────────────────────────────────────────────╯
```

Compact card (`--compact --no-color`):

```
╭──────────────────────────────────────────────────────────────────╮
│  Jason  @sethacked  ·  Founder of setHacked                      │
│  TypeScript · Node.js · React · Next.js · AWS · AI Agents & MCP  │
│  $ git status                                                    │
│  https://sethacked.com                                           │
│  https://x.com/setHacked                                         │
│  https://github.com/jasondotsetHacked/hacker-card                │
╰──────────────────────────────────────────────────────────────────╯
```

JSON (`--json`):

```json
{
  "name": "Jason",
  "handle": "@sethacked",
  "title": "Founder of setHacked",
  "bio": "Jason (@sethacked), founder of setHacked — building AI, automation, and software projects from idea to finish.",
  "stack": [
    "TypeScript",
    "Node.js",
    "React",
    "Next.js",
    "AWS",
    "AI Agents & MCP"
  ],
  "favoriteCommand": "git status",
  "links": {
    "website": "https://sethacked.com",
    "x": "https://x.com/setHacked",
    "github": "https://github.com/jasondotsetHacked/hacker-card"
  }
}
```

## Links

- Website: [https://sethacked.com](https://sethacked.com)
- X: [https://x.com/setHacked](https://x.com/setHacked)
- Source: [https://github.com/jasondotsetHacked/hacker-card](https://github.com/jasondotsetHacked/hacker-card)
