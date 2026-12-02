# Changelog

All notable changes to opencode-go-usage-tui. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.4.3]
### Fixed
- Adapted to the official docs revamp: model/pricing data moved from `docs/go` to `docs/console/models`; the default data source is switched.
- Parser now supports the new structure: the price table is the model source, and the request-limits/retention tables are optional (missing tables no longer break parsing).
- The official site removed per-model request limits and the monthly limit ($): model details no longer show these empty fields (only fields with data such as tiered pricing and SDK); the collapsed row shows "—" when there is no monthly limit.

## [1.4.2]
### Fixed
- Adapted to the official console revamp: usage now reads from `GET /console/api/go/status` (the old `/_server` RPC is gone — 404 or SPA HTML), authenticated with the `__Host-console_session` cookie and `x-org-id` for the workspace.
- Quota is now computed from `microCents` (`used/limit`); when the monthly meter has no `resetsAt`, the subscription period end is used as a fallback.
- The per-model usage breakdown endpoint was removed by the official site; "Show details" now shows "No data" instead of "Query failed".
- `/go-config` guidance and docs now point to `__Host-console_session` (the old `auth` cookie no longer works).

## [1.4.1]
### Added
- Limited-time promo display: for promo models, collapsed rows show the multiplier before the usage cap (e.g. `4x$60`); expanded details show a "Limited boost" label and per-tier "original → promo" values (e.g. `26,000 (was 6,500)`, `$60 (was $15)`).
- Promo end date shown as digits (`End 9.20`) for at-a-glance reading.
### Fixed
- TUI crash when expanding a model with promo annotations: the official page marks original values and promo copy with `<del>`/`<small>`/`<br>`, which got concatenated into model names/numbers, breaking the match with the price table (zero price tiers) and dereferencing undefined at render time.
- `/go-changes` list bounced back to the top when scrolling: all options shared the same `value`, so `DialogSelect` could not locate the scroll anchor and every row was highlighted at once.
- Expanded details now degrade gracefully (no crash) when a model has no price tiers.

## [1.4.0]
### Added
- Data-source adapter layer (`src/sources.ts`): decouples data sources from panels, enabling a smooth switch to an official API later.
- `/go-changes` command: lists past price/limit changes grouped by time with localized field names.
- Fully configurable: `docs_url` / `usage_endpoint` / `usage_server_id` / `details_server_id` / `history_limit` via config.json or environment variables (official changes can be hot-fixed without a release).
- Archive the raw HTML on parse failure (`go-pricing-last.html`) for diagnosis.
- Snapshot unit tests for the parser (`bun test`).
### Changed
- Change history now records only fetches that actually changed; retention default raised to 50 (configurable).
- Pricing parsing now identifies tables by header content and columns by header name (immune to reordering/renaming/inserting columns); with EN/ZH header fallback and more tolerant number parsing.
- Graceful degradation: skip a capability instead of crashing when the host plugin API changes or is missing.
### Fixed
- Model scraping broke (0 models) after the official docs page prepended changelog tables and renamed the price table's last column (Usage→Monthly limit).
- The `/go-settings` focused-model picker falls back to the local store when in-memory data isn't loaded yet.

## [1.3.9]
### Fixed
- Model scraping broke (returned 0 models) after the official docs page prepended changelog tables. Tables are now identified by header content instead of fixed indices.
- The `/go-settings` focused-model picker now falls back to the local pricing store when in-memory data isn't loaded yet, so it no longer shows 0 selectable models.

## [1.3.8]
### Added
- Old-value comparison for price/limit changes: in expanded details, changed fields color the current value by direction (price up=red, down=green; limit up=green, down=red) and show the old value inline (`(old N)`), making changes clearer.
### Fixed
- When "focused models" is set, newly added models are now always shown (no longer hidden by the focus filter) and highlighted in green as "added".
- Chinese text remained after switching to English (legend, settings hints, focused-model count etc. moved to i18n).

## [1.3.7]
### Refactored
- Split the 1251-line single file into modules: `config` / `state` / `helpers` / `hooks` / `api` / `panels` / `ui`.
- Converged the two panels' resize guards and theme-color logic into reusable hooks (`usePanelBox` / `useThemeColors`).
- Price panel alignment now uses a pure signal-based width instead of reading live `boxEl.width`.
### Fixed
- Changing the usage/limit refresh interval now takes effect immediately (no restart needed).
- Categorized pricing fetch failures: network / HTTP / official page structure change, each with its own message.
- Automatic backoff on network failure: after 3 consecutive failures the refresh interval is stretched 5x (capped at 10 min), reset on success.
- Abort in-flight per-model usage requests on unmount.
- Show "No data" instead of "Query failed" when there is no usage data.
- Fixed blank line when expanding/collapsing per-model usage details.
### Other
- README language-switch links now point to full repository URLs (no more 404 on the npmjs page).

## [1.3.6]
### Added
- "Show details" on the usage panel: per-model breakdown for 5h / Weekly / Monthly listing occupied %, usage ($) and quota ($); multiple ranges can stay expanded and refresh automatically.
### Fixed
- Ctrl+C exit of opencode was stalled by persistent timers, causing the cmd window to lag then close (all polls are now `unref`'d).
- Usage/pricing parsing adapted to the new official data format (decimal percents, `usage`/`limit` fields, per-model detail endpoint).

## [1.3.5]
### Added
- Narrow-screen protection: panels auto-hide when the terminal has fewer columns than a threshold and restore when widened.
- Global exception safety net and a singleton pricing poll to prevent timer stacking across remounts.
### Fixed
- Crash when switching sessions with `/session` (reference to an undeclared variable and an invalid call).
- "Query failed" when the usage percent is a decimal (e.g. 0.1%).

## [1.3.4]
### Fixed
- Text-selection highlight when expanding model details (restored `selectable={false}` on all panel text).

## [1.3.3]
### Fixed
- Blank line between model rows (cascading forced re-render after data arrival to re-measure each row height).

## [1.3.2]
### Added
- Inline expansion on the model limits panel: tiered pricing, request limits, metadata details.
- Auto-comparison on every refresh: added=green / pricing=blue / limits=orange, inline highlight + toast + change log at the bottom.
- Collapsed rows show the usage cap ($); expanded details show exact request counts (thousands separators).

## [1.3.0]
### Fixed
- Usage at 100% (`rate-limited`) now displays correctly with reset time instead of "Query failed".
- Right-aligned price panel values.

## [1.2.0]
### Added
- Model request limits panel, focused-models filter, refresh interval settings.
- Earlier: auth cookie encrypted with AES-256-GCM with automatic migration of legacy plaintext config.
