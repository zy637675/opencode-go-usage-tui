# opencode-go-usage-tui

<div align="center">

🌏 **Language / 语言:** [English](https://github.com/zy637675/opencode-go-usage-tui/blob/main/README_EN.md) | [简体中文](https://github.com/zy637675/opencode-go-usage-tui/blob/main/README.md)

</div>

Display your OpenCode Go quota usage (5h / weekly / monthly) and model request limits in the OpenCode sidebar in real time.

Bilingual UI (Chinese / English) — switch with `/go-lang`, or pick a language during the first-run onboarding.

## Features

- **Two independent panels**: `Go Usage` (quota percentage + progress bar) + `Model Limits`, each collapsible independently
- **Model limits at a glance**: collapsed rows show each model's usage cap ($); click a row to expand pricing details and full request caps (5h / weekly / monthly)
- **Tiered pricing display**: models priced by context tiers (e.g. GPT 5.6 Luna ≤272K / >272K, DeepSeek V4 Off-Peak / Peak) list input/output/cache prices per tier
- **Limited-time promo**: for promo models, collapsed rows show the multiplier before the cap (e.g. `4x$60`); expanded details show a "Limited boost" label and per-tier "original → promo" values (e.g. `26,000 (was 6,500)`, `$60 (was $15)`), with the end date as digits (`End 9.20`)
- **Change highlights & changelog**: added=green, price change=blue, limit change=orange; expand to see ↑/↓ arrows per tier; recent change details listed at panel bottom
- **Focused models**: use `/go-settings` to whitelist only the models you care about
- **Adjustable refresh intervals**: set usage and limit refresh intervals via `/go-settings` (in seconds)
- **Secure storage**: auth cookie encrypted with AES-256-GCM, legacy plaintext auto-migrated
- **Change alerts**: toast notification when prices/limits change; last 10 changes kept

## Install

### Option 1: Install via OpenCode command (recommended)

In OpenCode, press **`Ctrl+P`** to open the command palette, search for **`install plugin`**, and enter:

```
opencode-go-usage-tui@latest
```

Press Enter, restart OpenCode, and both panels will appear in the sidebar.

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
2. **Console session cookie**: in your browser, F12 → Application → Cookies → opencode.ai → copy the `__Host-console_session` value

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
  "cookie": "__Host-console_session value",
  "ui": {
    "usage_panel": true,
    "price_panel": true
  },
  "focus_models": ["grok-4-5"],
  "refresh_interval_sec": 60,
  "pricing_interval_sec": 1800
}
```

| Field | Description |
| ----- | ----------- |
| `ui.usage_panel` | Show/hide usage panel (default true) |
| `ui.price_panel` | Show/hide limits panel (default true) |
| `focus_models` | Focused model whitelist (empty array shows all) |
| `refresh_interval_sec` | Usage refresh interval in seconds (default 60) |
| `pricing_interval_sec` | Limit refresh interval in seconds (default 1800) |
| `history_limit` | Number of change records to keep (default 50) |
| `docs_url` | Pricing page URL (for official changes; empty = built-in default) |
| `usage_endpoint` | `_server` endpoint (empty = built-in default) |
| `usage_server_id` | Aggregate usage function id (hot-fix when the official id changes) |
| `details_server_id` | Per-model details function id (hot-fix when the official id changes) |

All fields can also be overridden by environment variables (higher priority): `OPENCODE_GO_HISTORY_LIMIT`, `OPENCODE_GO_DOCS_URL`, `OPENCODE_GO_USAGE_ENDPOINT`, `OPENCODE_GO_USAGE_SERVER_ID`, `OPENCODE_GO_DETAILS_SERVER_ID`.

## Getting the console session cookie

1. Log into the opencode.ai console in Chrome
2. Press F12 to open DevTools → Application → Cookies → select opencode.ai
3. Find `__Host-console_session`, copy its Value

The session expires eventually; repeat the steps above to get a new one.

> ℹ️ After the console revamp, usage comes from `GET /console/api/go/status` (authenticated with `__Host-console_session`); the old `auth` cookie and `/_server` endpoint no longer work.

## Usage

- **`/go-config`**: set workspace_id and auth cookie
- **`/go-settings`**: set focused models, usage refresh interval, limit refresh interval
- **`/go-changes`**: view past price/limit changes (grouped by time, localized field names)
- **`/go-lang`**: switch between 中文 / English
- Usage above the threshold (default 80%, adjustable via `OPENCODE_GO_WARN_THRESHOLD`) is shown in red
- Click the panel title to collapse/expand
- Each of 5h / Weekly / Monthly usage has a "Show details" toggle: lists per-model occupied %, usage ($) and quota ($); multiple ranges can stay expanded at once
- Panels auto-hide when the terminal is too narrow (< 90 columns) and restore when widened
- The panel title shows the current plugin version (e.g. `v1.4.3`)

## Model limits / pricing panel

- Collapsed rows: `model name + monthly cap ($)`; the official site removed the monthly cap, so it usually shows "—" (shows a value if the official site restores it); justified and never wrapped; click any row to expand details
- Expanded details (line-by-line list, **only fields with data are shown**):
  - Pricing — tiered models listed input/output/cache-read/cache-write ($/MTok) per tier, with ↑/↓ arrows on price changes
  - Request caps — per-5h / weekly / monthly request counts (the official site removed these; shown only when data exists)
  - Limited boost — if the official site provides promo annotations, shows multiplier, end date and per-tier "original → promo" values
  - Metadata — SDK (retention / training shown only when present)
- Scraped live from opencode.ai/docs/console/models (public data, no login)
- Auto-refreshes every 30 minutes by default (adjustable via `/go-settings` or `pricing_interval_sec`)
- Each refresh diffs against the last snapshot:
  - Changed rows are color-coded: added=green, price change=blue, limit change=orange; click to expand details
  - In expanded details, changed fields color the current value by direction (price up=red/down=green, limit up=green/down=red) and show the old value inline as `(old N)`
  - When "focused models" is set, newly added models are still shown (highlighted green), never hidden by the focus list
  - Toast alert + "limit change log" at the panel bottom; last 10 changes kept in `go-pricing-data.json`
- When quota hits 100% (`rate-limited` status), usage and reset time still display normally - no "query failed" error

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