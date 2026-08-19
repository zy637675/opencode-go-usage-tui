# opencode-go-usage-tui

<div align="center">

🌏 **Language / 语言:** [English](/README_EN.md) | [简体中文](/README.md)

</div>

Display your OpenCode Go quota usage (5h / weekly / monthly) in the OpenCode sidebar in real time.

Bilingual UI (Chinese / English) — switch with `/go-lang`, or pick a language during the first-run onboarding.

## Install

### Option 1: Install via OpenCode command (recommended)

In OpenCode, press **`Ctrl+P`** to open the command palette, search for **`install plugin`**, and enter:

```
opencode-go-usage-tui@latest
```

Press Enter, restart OpenCode, and the "Go Usage" panel will appear in the sidebar.

### Option 2: npm global install

```bash
npm install -g opencode-go-usage-tui
```

Then add it to the `plugin` array in `~/.config/opencode/tui.json`:

```json
{
  "plugin": ["opencode-go-usage-tui@latest"]
}
```

Restart OpenCode.

## Configuration

### Option 1: Slash command (recommended)

Run in the TUI:

```
/go-config
```

Enter two values (unique per user — get them by logging into opencode.ai):

1. **workspace_id**: starts with `wrk_`, found in the opencode.ai console URL
2. **auth cookie**: in your browser, F12 → Application → Cookies → opencode.ai → copy the `auth` value (starts with `Fe26.2*`)

Config is saved to `~/.config/opencode/`:

- `go-usage-config.json` — workspace_id (plain text, not sensitive)
- `go-auth-cookie.enc` — auth cookie (**AES-256-GCM encrypted**)
- `.encryption-key` — encryption key (random 32 bytes)

> 🔒 **Security**: The cookie is stored encrypted with AES-256-GCM, with a randomly generated key stored separately — backups, syncs, and logs cannot leak the cookie. Legacy plaintext files (`go-auth-cookie.txt` / cookie embedded in config.json) are **auto-migrated** to encrypted storage on first read, and the plaintext is cleaned up.
>
> ⚠️ Limitation: The key lives in the same directory as the ciphertext. This defends against passive leaks (backups/sync) but not against local malware that can read your user directory. Use system credential storage (Windows DPAPI / macOS Keychain) for stronger protection.

### Option 2: Environment variables

| Variable | Description |
| -------- | ----------- |
| `OPENCODE_GO_WORKSPACE_ID` | Workspace ID |
| `OPENCODE_GO_AUTH_COOKIE` | Auth cookie value |

### Option 3: Config file

Create `~/.config/opencode/go-usage-config.json` manually:

```json
{
  "workspace_id": "wrk_xxxxxxxxxxxx",
  "cookie": "Fe26.2*..."
}
```

## Getting the auth cookie

1. Log into opencode.ai in Chrome
2. Press F12 to open DevTools → Application → Cookies → select opencode.ai
3. Find `auth`, copy its Value

The cookie is valid for about 1 year; get a new one after it expires.

## Usage

- The sidebar panel auto-refreshes every 60 seconds (adjustable via `OPENCODE_GO_CHECK_INTERVAL`, in milliseconds)
- Usage above the threshold (default 80%, adjustable via `OPENCODE_GO_WARN_THRESHOLD`) is shown in red
- Click the panel title to collapse/expand
- If misconfigured, the panel shows "Not configured" — run `/go-config` to set up
- The panel title shows the current plugin version (e.g. `v1.1.0`)

## Language

- On first install, a language picker pops up automatically; if the account isn't configured yet, it continues into the `/go-config` onboarding
- Run `/go-lang` anytime to switch between 中文 / English; your preference is remembered
- Auto-detects system language (Chinese systems default to 中文, everything else defaults to English)

## Development

```bash
# Build
bun run build.tui.mjs
# or
npm run build
```

## License

MIT