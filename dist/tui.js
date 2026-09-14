// src/index.tsx
import { createComponent as _$createComponent4 } from "@opentui/solid";

// src/state.ts
import { createSignal } from "solid-js";

// src/i18n.ts
var ZH_T = {
  panelTitle: "Go \u7528\u91CF",
  rowRolling: "5\u5C0F\u65F6\u7528\u91CF",
  rowWeekly: "\u6BCF\u5468\u7528\u91CF",
  rowMonthly: "\u6BCF\u6708\u7528\u91CF",
  showDetails: "\u663E\u793A\u8BE6\u60C5",
  hideDetails: "\u9690\u85CF\u8BE6\u60C5",
  usageColModel: "\u6A21\u578B",
  usageColCost: "\u7528\u91CF",
  usageColQuota: "\u914D\u989D",
  usageColPct: "\u5360\u7528%",
  weeklyShort: "\u5468",
  updatedAt: "\u6700\u8FD1\u66F4\u65B0",
  notConfigured: "\u672A\u914D\u7F6E\u8D26\u53F7",
  notConfiguredHint: "\u8F93\u5165 /go-config \u8BBE\u7F6E",
  loading: "\u52A0\u8F7D\u4E2D...",
  queryFailed: "\u67E5\u8BE2\u5931\u8D25",
  noData: "\u65E0\u6570\u636E",
  cookieExpired: "cookie \u5DF2\u8FC7\u671F",
  reconfigureHint: "\u8F93\u5165 /go-config \u91CD\u65B0\u914D\u7F6E",
  resetDone: "\u5DF2\u91CD\u7F6E",
  dayHour: "{d}\u5929{h}\u5C0F\u65F6",
  hourMin: "{h}\u5C0F\u65F6{m}\u5206\u949F",
  minute: "{m}\u5206\u949F",
  cmdTitle: "Go Usage: Configure",
  cmdDesc: "\u8BBE\u7F6E OpenCode Go workspace ID \u548C auth cookie",
  wsPromptTitle: "\u8F93\u5165 workspace_id",
  wsPromptDesc: "\u5728 opencode.ai \u63A7\u5236\u53F0 URL \u4E2D\u83B7\u53D6\uFF08wrk_ \u5F00\u5934\uFF09",
  wsPlaceholder: "wrk_xxxxxxxxxxxx",
  cookiePromptTitle: "\u8F93\u5165 auth cookie",
  cookiePromptDesc: "\u767B\u5F55 opencode.ai \u540E\uFF0C\u6D4F\u89C8\u5668 F12 \u2192 Application \u2192 Cookies \u2192 opencode.ai \u2192 \u590D\u5236 auth \u7684\u503C",
  cookiePlaceholder: "Fe26.2*...",
  configSaved: "Go \u7528\u91CF\u914D\u7F6E\u5DF2\u4FDD\u5B58",
  langTitle: "\u663E\u793A\u8BED\u8A00",
  langCmdTitle: "Go Usage: Language",
  langCmdDesc: "\u5207\u6362\u663E\u793A\u8BED\u8A00 | Switch display language",
  langSwitchedZh: "\u5DF2\u5207\u6362\u4E3A\u4E2D\u6587",
  langSwitchedEn: "Switched to English",
  onboardLangTitle: "Welcome to Go Usage / \u6B22\u8FCE\u4F7F\u7528 Go \u7528\u91CF",
  onboardLangDesc: "Choose display language / \u9009\u62E9\u663E\u793A\u8BED\u8A00",
  onboardConfigTitle: "Welcome to Go Usage / \u6B22\u8FCE\u4F7F\u7528 Go \u7528\u91CF",
  onboardConfigDesc: "First-time setup / \u9996\u6B21\u4F7F\u7528\u9700\u914D\u7F6E\u8D26\u53F7",
  setupCanceled: "\u5DF2\u53D6\u6D88\u914D\u7F6E\uFF0C\u8F93\u5165 /go-config \u53EF\u91CD\u65B0\u8BBE\u7F6E",
  // ── 模型限额表 ──
  priceTitle: "\u6A21\u578B\u9650\u989D",
  priceLoading: "\u6293\u53D6\u9650\u989D\u4E2D...",
  priceError: "\u9650\u989D\u6293\u53D6\u5931\u8D25",
  priceErrorFormat: "\u5B98\u65B9\u9875\u9762\u7ED3\u6784\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u5347\u7EA7\u63D2\u4EF6",
  priceUpdated: "\u66F4\u65B0\u65F6\u95F4",
  priceChanged: "\u9650\u989D\u6709\u53D8\u5316",
  priceNoChange: "\u65E0\u53D8\u5316",
  priceChangesSummary: "{t}\u9879\u53D8\u5316 \u65B0\u589E{a}/\u4E0B\u67B6{r}/\u9650\u989D{l}",
  priceVariantTag: "{n}\u4E2A\u6863\u4F4D",
  priceInput: "\u8F93\u5165",
  priceOutput: "\u8F93\u51FA",
  priceCacheRead: "\u7F13\u5B58\u8BFB",
  priceCacheWrite: "\u7F13\u5B58\u5199",
  priceUsage: "\u6708\u9650\u989D",
  pricePromoLabel: "\u9650\u65F6\u7FFB\u500D",
  priceWas: "\uFF08\u539F{v}\uFF09",
  pricePrev: "\uFF08\u65E7{v}\uFF09",
  priceReq5h: "5h\u8BF7\u6C42",
  priceReqWeek: "\u5468\u8BF7\u6C42",
  priceReqMonth: "\u6708\u8BF7\u6C42",
  priceModelCol: "\u6A21\u578B",
  priceReqs: "\u4E0A\u9650($)",
  priceSdk: "SDK",
  priceDiffUp: "\u2191{v}",
  priceDiffDown: "\u2193{v}",
  priceDiffSame: "=",
  priceChartTitle: "\u9650\u989D\u53D8\u5316\u8BB0\u5F55",
  priceChartEmpty: "\u6682\u65E0\u53D8\u5316\u8BB0\u5F55",
  priceChartAdded: "\u65B0\u589E: {n}",
  priceChartChanged: "\u53D8\u5316: {n}",
  priceChartRemoved: "\u79FB\u9664: {n}",
  priceCollapse: "\u9650\u989D\u8868",
  priceExpand: "\u9650\u989D\u8868",
  priceRetention: "\u4FDD\u7559\u671F",
  priceTraining: "\u8BAD\u7EC3",
  priceTier: "\u6863\u4F4D",
  changelogTitle: "\u6700\u8FD1\u53D8\u5316",
  typeAdded: "\u65B0\u589E",
  typeRemoved: "\u4E0B\u67B6",
  typePricing: "\u4EF7\u683C",
  typeLimits: "\u9650\u989D",
  legendChanged: "\u7EFF=\u65B0\u589E \u84DD=\u4EF7\u683C \u6A59=\u9650\u989D\xB7\u70B9\u51FB\u5C55\u5F00",
  countUnit: "\u4E2A",
  refreshUsageHint: "\u8F93\u5165\u79D2\u6570\uFF08\u9ED8\u8BA4 60\uFF09",
  refreshPricingHint: "\u8F93\u5165\u79D2\u6570\uFF08\u9ED8\u8BA4 1800\uFF09",
  focusAllTitle: "\u5168\u90E8\u663E\u793A\uFF08\u5DF2\u9009 {n}\uFF09",
  settingsTitle: "Go \u7528\u91CF\u8BBE\u7F6E",
  settingsDesc: "\u5173\u6CE8\u6A21\u578B\u3001\u5237\u65B0\u95F4\u9694\u8BBE\u7F6E",
  changesCmdTitle: "Go \u7528\u91CF: \u53D8\u5316\u8BB0\u5F55",
  changesCmdDesc: "\u67E5\u770B\u4EF7\u683C/\u9650\u989D\u7684\u5386\u6B21\u53D8\u5316",
  settingsFocus: "\u5173\u6CE8\u7684\u6A21\u578B",
  settingsRefresh: "\u5237\u65B0\u95F4\u9694 (\u79D2)",
  settingsRefreshUsage: "\u7528\u91CF\u5237\u65B0\u95F4\u9694 (\u79D2)",
  settingsRefreshPricing: "\u9650\u989D\u5237\u65B0\u95F4\u9694 (\u79D2)",
  settingsSaved: "\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",
  settingsCanceled: "\u5DF2\u53D6\u6D88\u8BBE\u7F6E",
  focusAll: "\u5168\u90E8\u9009\u62E9",
  focusNone: "\u6E05\u7A7A\u9009\u62E9",
  focusModelsHint: "\u9009\u62E9\u8981\u5173\u6CE8\u7684\u6A21\u578B\uFF08\u7559\u7A7A\u663E\u793A\u5168\u90E8\uFF09",
  focusDone: "\u5B8C\u6210",
  focusToggle: "\u5207\u6362\u9009\u4E2D",
  focusSelected: "\u5DF2\u9009 {n}"
};
var EN_T = {
  panelTitle: "Go Usage",
  rowRolling: "5h usage",
  rowWeekly: "Weekly",
  rowMonthly: "Monthly",
  showDetails: "Show details",
  hideDetails: "Hide details",
  usageColModel: "Model",
  usageColCost: "Usage",
  usageColQuota: "Quota",
  usageColPct: "Occupied %",
  weeklyShort: "Wk",
  updatedAt: "Updated",
  notConfigured: "Not configured",
  notConfiguredHint: "Run /go-config to set up",
  loading: "Loading...",
  queryFailed: "Query failed",
  noData: "No data",
  cookieExpired: "Cookie expired",
  reconfigureHint: "Run /go-config to reconfigure",
  resetDone: "Reset",
  dayHour: "{d}d {h}h",
  hourMin: "{h}h {m}m",
  minute: "{m}m",
  cmdTitle: "Go Usage: Configure",
  cmdDesc: "Set OpenCode Go workspace ID and auth cookie",
  wsPromptTitle: "Enter workspace_id",
  wsPromptDesc: "Get it from the opencode.ai console URL (starts with wrk_)",
  wsPlaceholder: "wrk_xxxxxxxxxxxx",
  cookiePromptTitle: "Enter auth cookie",
  cookiePromptDesc: "After logging into opencode.ai, press F12 \u2192 Application \u2192 Cookies \u2192 opencode.ai \u2192 copy the auth value",
  cookiePlaceholder: "Fe26.2*...",
  configSaved: "Go usage config saved",
  langTitle: "Display language",
  langCmdTitle: "Go Usage: Language",
  langCmdDesc: "\u5207\u6362\u663E\u793A\u8BED\u8A00 | Switch display language",
  langSwitchedZh: "\u5DF2\u5207\u6362\u4E3A\u4E2D\u6587",
  langSwitchedEn: "Switched to English",
  onboardLangTitle: "Welcome to Go Usage / \u6B22\u8FCE\u4F7F\u7528 Go \u7528\u91CF",
  onboardLangDesc: "Choose display language / \u9009\u62E9\u663E\u793A\u8BED\u8A00",
  onboardConfigTitle: "Welcome to Go Usage / \u6B22\u8FCE\u4F7F\u7528 Go \u7528\u91CF",
  onboardConfigDesc: "First-time setup / \u9996\u6B21\u4F7F\u7528\u9700\u914D\u7F6E\u8D26\u53F7",
  setupCanceled: "Setup canceled, run /go-config to reconfigure",
  // ── 模型限额表 ──
  priceTitle: "Model Limits",
  priceLoading: "Fetching limits...",
  priceError: "Limit fetch failed",
  priceErrorFormat: "Official page structure changed; please update the plugin",
  priceUpdated: "Limits updated",
  priceChanged: "Limits changed",
  priceNoChange: "No changes",
  priceChangesSummary: "{t} changes +{a} -{r} ~{l}",
  priceVariantTag: "{n} tiers",
  priceInput: "In",
  priceOutput: "Out",
  priceCacheRead: "Cache In",
  priceCacheWrite: "Cache Wr",
  priceUsage: "Usage",
  pricePromoLabel: "Limited boost",
  priceWas: " (was {v})",
  pricePrev: " (prev {v})",
  priceReq5h: "5h req",
  priceReqWeek: "Wk req",
  priceReqMonth: "Mo req",
  priceModelCol: "Model",
  priceReqs: "Limit ($)",
  priceSdk: "SDK",
  priceDiffUp: "\u2191{v}",
  priceDiffDown: "\u2193{v}",
  priceDiffSame: "=",
  priceChartTitle: "Limit change history",
  priceChartEmpty: "No change history yet",
  priceChartAdded: "Added: {n}",
  priceChartChanged: "Changed: {n}",
  priceChartRemoved: "Removed: {n}",
  priceCollapse: "Limits",
  priceExpand: "Limits",
  priceRetention: "Retention",
  priceTraining: "Training",
  priceTier: "Tier",
  changelogTitle: "Recent changes",
  typeAdded: "Added",
  typeRemoved: "Removed",
  typePricing: "Pricing",
  typeLimits: "Limit",
  legendChanged: "Green=added Blue=pricing Orange=limits \xB7 click to expand",
  countUnit: "selected",
  refreshUsageHint: "Enter seconds (default 60)",
  refreshPricingHint: "Enter seconds (default 1800)",
  focusAllTitle: "Show all ({n} selected)",
  settingsTitle: "Go Usage Settings",
  settingsDesc: "Focused models, refresh interval settings",
  changesCmdTitle: "Go Usage: Change log",
  changesCmdDesc: "View past price/limit changes",
  settingsFocus: "Focused models",
  settingsRefresh: "Refresh interval (sec)",
  settingsRefreshUsage: "Usage refresh interval (sec)",
  settingsRefreshPricing: "Limit refresh interval (sec)",
  settingsSaved: "Settings saved",
  settingsCanceled: "Settings canceled",
  focusAll: "Select all",
  focusNone: "Clear selection",
  focusModelsHint: "Select models to focus (empty shows all)",
  focusDone: "Done",
  focusToggle: "Toggle select",
  focusSelected: "{n} selected"
};
var LANGS = { zh: ZH_T, en: EN_T };
var LANG_META = [
  { code: "zh", label: "\u4E2D\u6587" },
  { code: "en", label: "English" }
];
function applyParams(tpl, params) {
  if (!params) return tpl;
  return tpl.replace(
    /\{(\w+)\}/g,
    (m, k) => k in params ? String(params[k]) : m
  );
}
function createT(getCode) {
  return (key, params) => applyParams(LANGS[getCode()][key], params);
}
function detectLang() {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
    if (loc.startsWith("zh")) return "zh";
    return "en";
  } catch {
    return "en";
  }
}

// src/state.ts
var [configTick, setConfigTick] = createSignal(0);
var [langCode, setLangCode] = createSignal(detectLang());
var t = createT(() => langCode());
var [sharedPricing, setSharedPricing] = createSignal(null);
var _pricingPollStarted = false;
var _pricingBootTimer = null;
var _pricingPollTimer = null;
var _pricingPollOwner = null;
function claimPricingPoll(token) {
  if (_pricingPollStarted) return false;
  _pricingPollStarted = true;
  _pricingPollOwner = token;
  return true;
}
function setPricingBootTimer(t2) {
  _pricingBootTimer = t2;
}
function setPricingPollTimer(t2) {
  _pricingPollTimer = t2;
}
function getPricingPollTimer() {
  return _pricingPollTimer;
}
function releasePricingPoll(token) {
  if (_pricingPollOwner !== token) return;
  if (_pricingBootTimer) {
    clearTimeout(_pricingBootTimer);
    _pricingBootTimer = null;
  }
  if (_pricingPollTimer) {
    clearTimeout(_pricingPollTimer);
    _pricingPollTimer = null;
  }
  _pricingPollOwner = null;
  _pricingPollStarted = false;
}
var SIDEBAR_MIN_COLS = 90;
var [termCols, setTermCols] = createSignal(
  typeof process !== "undefined" && process.stdout?.columns || 100
);
try {
  ;
  process.stdout.on("resize", () => {
    const c = process.stdout?.columns | 0;
    if (c > 0) setTermCols(c);
  });
} catch {
}

// src/helpers.ts
var VERSION = "1.4.0";
function formatReset(sec) {
  if (sec <= 0) return t("resetDone");
  const d = Math.floor(sec / 86400);
  const h = Math.floor(sec % 86400 / 3600);
  const m = Math.floor(sec % 3600 / 60);
  if (d > 0) return t("dayHour", { d, h });
  if (h > 0) return t("hourMin", { h, m });
  return t("minute", { m });
}
function progressBar(percent, width) {
  const clamped = Math.max(0, Math.min(100, percent));
  const filled = Math.round(clamped / 100 * width);
  const empty = Math.max(0, width - filled);
  return "\u2588".repeat(filled) + "\u2591".repeat(empty);
}
function visualWidth(s) {
  let w = 0;
  for (const c of s) {
    const code = c.codePointAt(0) ?? 0;
    w += code >= 4352 && code <= 4447 || code >= 11904 && code <= 42191 || code >= 44032 && code <= 55203 || code >= 63744 && code <= 64255 || code >= 65281 && code <= 65376 || code >= 65504 && code <= 65510 ? 2 : 1;
  }
  return w;
}
var FALLBACK = {
  primary: "#8B9DAF",
  text: "#C5C5BB",
  muted: "#7A7A72",
  success: "#9CAF8B",
  warning: "#C5B88D",
  error: "#B08A8A",
  border: "#6B6B63"
};
function hex(raw) {
  if (typeof raw === "string" && raw.startsWith("#") && raw.length >= 7) return raw;
  if (raw && typeof raw === "object" && typeof raw.r === "number") {
    const r = Math.round(raw.r * 255), g = Math.round(raw.g * 255), b = Math.round(raw.b * 255);
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  return "";
}
function kvTryGet(api, key) {
  try {
    return api.kv.get(key);
  } catch {
    return void 0;
  }
}
function kvTrySet(api, key, val) {
  try {
    api.kv.set(key, val);
  } catch {
  }
}
function toastTry(api, opts) {
  try {
    api.ui?.toast?.(opts);
  } catch {
  }
}

// src/config.ts
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
var CHECK_INTERVAL = Number(process?.env?.OPENCODE_GO_CHECK_INTERVAL ?? 6e4);
var WARN_THRESHOLD = Number(process?.env?.OPENCODE_GO_WARN_THRESHOLD ?? 0.8);
var CONFIG_DIR = process?.env?.OPENCODE_CONFIG_DIR || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "") || process?.env?.HOME + "/.config/opencode";
var CONFIG_FILE = join(CONFIG_DIR, "go-usage-config.json");
var COOKIE_ENC_FILE = join(CONFIG_DIR, "go-auth-cookie.enc");
var KEY_FILE = join(CONFIG_DIR, ".encryption-key");
var COOKIE_PLAIN_FILE = `${CONFIG_DIR}\\go-auth-cookie.txt`;
var KV_PREFIX = "go-usage";
function loadEncryptionKey() {
  try {
    const hex2 = readFileSync(KEY_FILE, "utf8").trim();
    if (hex2) return Buffer.from(hex2, "hex");
  } catch {
  }
  const key = randomBytes(32);
  mkdirSync(dirname(KEY_FILE), { recursive: true });
  writeFileSync(KEY_FILE, key.toString("hex"), { encoding: "utf8", mode: 384 });
  return key;
}
function encryptText(text) {
  const key = loadEncryptionKey();
  const iv = randomBytes(16);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = cipher.update(text, "utf8", "hex") + cipher.final("hex");
  return JSON.stringify({ v: 1, iv: iv.toString("hex"), data, tag: cipher.getAuthTag().toString("hex") });
}
function decryptText(encJson) {
  const { iv, data, tag } = JSON.parse(encJson);
  const key = loadEncryptionKey();
  const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "hex"));
  decipher.setAuthTag(Buffer.from(tag, "hex"));
  return decipher.update(data, "hex", "utf8") + decipher.final("utf8");
}
function readJsonFile(file) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}
function loadConfig() {
  const env = process?.env ?? {};
  const fileCfg = readJsonFile(CONFIG_FILE) ?? {};
  const common = {
    usagePanel: fileCfg.ui?.usage_panel ?? true,
    pricePanel: fileCfg.ui?.price_panel ?? true,
    focusModels: fileCfg.focus_models ?? [],
    refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3)) * 1e3,
    pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3 * 30)) * 1e3,
    usageServerId: env.OPENCODE_GO_USAGE_SERVER_ID || fileCfg.usage_server_id || "",
    detailsServerId: env.OPENCODE_GO_DETAILS_SERVER_ID || fileCfg.details_server_id || "",
    docsUrl: env.OPENCODE_GO_DOCS_URL || fileCfg.docs_url || "",
    usageEndpoint: env.OPENCODE_GO_USAGE_ENDPOINT || fileCfg.usage_endpoint || "",
    historyLimit: Number(env.OPENCODE_GO_HISTORY_LIMIT ?? fileCfg.history_limit ?? 50)
  };
  if (env.OPENCODE_GO_AUTH_COOKIE) {
    return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: env.OPENCODE_GO_AUTH_COOKIE, ...common };
  }
  try {
    if (existsSync(COOKIE_ENC_FILE)) {
      const cookie = decryptText(readFileSync(COOKIE_ENC_FILE, "utf8"));
      if (cookie) {
        return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: cookie, ...common };
      }
    }
  } catch {
  }
  const legacyCookie = fileCfg.auth_cookie || fileCfg.cookie || (() => {
    try {
      return readFileSync(COOKIE_PLAIN_FILE, "utf8").trim();
    } catch {
      return "";
    }
  })();
  if (legacyCookie) {
    const enc = encryptText(legacyCookie);
    mkdirSync(CONFIG_DIR, { recursive: true });
    writeFileSync(COOKIE_ENC_FILE, enc, "utf8");
    const cleanCfg = { ...fileCfg };
    delete cleanCfg.cookie;
    delete cleanCfg.auth_cookie;
    try {
      writeFileSync(CONFIG_FILE, JSON.stringify(cleanCfg, null, 2), "utf8");
    } catch {
    }
    try {
      if (existsSync(COOKIE_PLAIN_FILE)) renameSync(COOKIE_PLAIN_FILE, COOKIE_PLAIN_FILE + ".bak");
    } catch {
    }
    return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: legacyCookie, ...common };
  }
  return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: "", ...common };
}
function saveConfig(patch) {
  const fileCfg = readJsonFile(CONFIG_FILE) ?? {};
  if (patch.workspace_id !== void 0) fileCfg.workspace_id = patch.workspace_id;
  if (patch.cookie !== void 0) {
    if (patch.cookie) {
      mkdirSync(CONFIG_DIR, { recursive: true });
      writeFileSync(COOKIE_ENC_FILE, encryptText(patch.cookie), "utf8");
      delete fileCfg.cookie;
      delete fileCfg.auth_cookie;
      try {
        if (existsSync(COOKIE_PLAIN_FILE)) renameSync(COOKIE_PLAIN_FILE, COOKIE_PLAIN_FILE + ".bak");
      } catch {
      }
    } else {
      try {
        if (existsSync(COOKIE_ENC_FILE)) renameSync(COOKIE_ENC_FILE, COOKIE_ENC_FILE + ".bak");
      } catch {
      }
    }
  }
  if (patch.ui !== void 0) {
    fileCfg.ui = { ...fileCfg.ui ?? {}, ...patch.ui };
  }
  if (patch.focus_models !== void 0) fileCfg.focus_models = patch.focus_models;
  if (patch.refresh_interval_sec !== void 0) fileCfg.refresh_interval_sec = patch.refresh_interval_sec;
  if (patch.pricing_interval_sec !== void 0) fileCfg.pricing_interval_sec = patch.pricing_interval_sec;
  try {
    mkdirSync(dirname(CONFIG_FILE), { recursive: true });
    writeFileSync(CONFIG_FILE, JSON.stringify(fileCfg, null, 2), "utf8");
  } catch {
  }
}

// src/panels/GoUsagePanel.tsx
import { createComponent as _$createComponent } from "@opentui/solid";
import { use as _$use } from "@opentui/solid";
import { createTextNode as _$createTextNode } from "@opentui/solid";
import { insertNode as _$insertNode } from "@opentui/solid";
import { memo as _$memo } from "@opentui/solid";
import { effect as _$effect } from "@opentui/solid";
import { insert as _$insert } from "@opentui/solid";
import { setProp as _$setProp } from "@opentui/solid";
import { createElement as _$createElement } from "@opentui/solid";
import { createSignal as createSignal3, createEffect as createEffect2, onMount, onCleanup as onCleanup2, Show } from "solid-js";

// src/api.ts
var REQUEST_TIMEOUT = 1e4;
var DEFAULT_USAGE_ENDPOINT = "https://opencode.ai/_server";
var DEFAULT_USAGE_AGG_ID = "c7389bd0e731f80f49593e5ee53835475f4e28594dd6bd83eb229bab753498cd";
var DEFAULT_USAGE_DETAILS_ID = "ba154d05c4028a885b8c753f9def7e45d87eb982e65fa8b14254cbe636168914";
var USAGE_AGG_ID = DEFAULT_USAGE_AGG_ID;
var USAGE_DETAILS_ID = DEFAULT_USAGE_DETAILS_ID;
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
async function fetchWithTimeout(url, opts, ms, externalSignal) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  const onAbort = () => ctrl.abort();
  externalSignal?.addEventListener("abort", onAbort);
  const signal = externalSignal ? AbortSignal.any([ctrl.signal, externalSignal]) : ctrl.signal;
  try {
    return await fetch(url, { ...opts, signal });
  } finally {
    clearTimeout(timer);
    externalSignal?.removeEventListener("abort", onAbort);
  }
}
async function fetchUsage(workspaceId, authCookie, signal) {
  if (!workspaceId || !authCookie) return { error: "not_configured" };
  try {
    const res = await fetchWithTimeout(
      loadConfig().usageEndpoint || DEFAULT_USAGE_ENDPOINT,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-server-id": loadConfig().usageServerId || USAGE_AGG_ID,
          "x-server-instance": "go-usage-tui",
          "cookie": `auth=${authCookie}`,
          "user-agent": UA
        },
        body: JSON.stringify({
          t: { t: 9, i: 0, l: 1, a: [{ t: 1, s: workspaceId }], o: 0 },
          f: 31,
          m: []
        })
      },
      REQUEST_TIMEOUT,
      signal
    );
    const text = await res.text();
    if (!res.ok) {
      if (res.status === 302) return { error: "cookie_expired" };
      return null;
    }
    if (text.includes("/auth/authorize") || text.includes("location")) {
      return { error: "cookie_expired" };
    }
    const extract = (key) => {
      const m = text.match(new RegExp(`${key}:[^}]*?\\{status:"[^"]*",resetInSec:(\\d+),usagePercent:([\\d.]+)`));
      if (!m) return null;
      return { resetInSec: Number(m[1]), usagePercent: Number(m[2]) };
    };
    const rollingUsage = extract("rollingUsage");
    const weeklyUsage = extract("weeklyUsage");
    const monthlyUsage = extract("monthlyUsage");
    if (!rollingUsage || !weeklyUsage || !monthlyUsage) return null;
    return { rollingUsage, weeklyUsage, monthlyUsage };
  } catch {
    return null;
  }
}
async function fetchUsageBreakdown(workspaceId, authCookie, range, signal) {
  if (!workspaceId || !authCookie) return null;
  const args = { t: { t: 9, i: 0, l: 2, a: [{ t: 1, s: workspaceId }, { t: 1, s: range }], o: 0 }, f: 31, m: [] };
  try {
    const res = await fetchWithTimeout(
      loadConfig().usageEndpoint || DEFAULT_USAGE_ENDPOINT,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-server-id": loadConfig().detailsServerId || USAGE_DETAILS_ID,
          "x-server-instance": "go-usage-tui",
          "cookie": `auth=${authCookie}`,
          "user-agent": UA
        },
        body: JSON.stringify(args)
      },
      8e3,
      signal
    );
    if (!res.ok) return null;
    const text = await res.text();
    const usageM = text.match(/usage:(\d+)/);
    const limitM = text.match(/limit:(\d+)/);
    const pctM = text.match(/usagePercent:([\d.]+)/);
    const rows = [];
    let pos = 0;
    let guard = 0;
    while (guard++ < 200) {
      const s = text.indexOf('{model:"', pos);
      if (s < 0) break;
      const e = text.indexOf("}", s);
      if (e < 0 || e - s > 600) break;
      const block = text.slice(s, e + 1);
      const nm = block.match(/model:"([^"]*)"/);
      const name = block.match(/name:"([^"]*)"/)?.[1];
      const cost = block.match(/cost:([\d.]+)/)?.[1];
      const qc = block.match(/quotaCost:([\d.]+)/)?.[1];
      const mul = block.match(/multiplier:([\d.]+)/)?.[1];
      const est = block.match(/estimated:(!?\w+)/)?.[1];
      const contrib = block.match(/contributionPercent:([\d.]+)/)?.[1];
      if (nm && name != null && cost != null) {
        rows.push({
          model: nm[1],
          name,
          cost: Number(cost),
          quotaCost: qc ? Number(qc) : 0,
          multiplier: mul ? Number(mul) : 1,
          estimated: est === "!0" || est === "true",
          contributionPercent: contrib ? Number(contrib) : 0
        });
      }
      pos = e + 1;
    }
    if (!usageM || !limitM || !pctM) return null;
    const usage = Number(usageM[1]);
    if (usage > 0 && rows.length === 0) return null;
    return { usage, limit: Number(limitM[1]), usagePercent: Number(pctM[1]), rows };
  } catch {
    return null;
  }
}

// src/pricing.ts
import { readFileSync as readFileSync2, writeFileSync as writeFileSync2, mkdirSync as mkdirSync2 } from "node:fs";
import { join as join2, dirname as dirname2 } from "node:path";
var DEFAULT_DOCS_URL = "https://opencode.ai/docs/go";
var PRICING_DIR = process?.env?.OPENCODE_CONFIG_DIR || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "") || process?.env?.HOME + "/.config/opencode";
var PRICING_FILE = join2(PRICING_DIR, "go-pricing-data.json");
function cleanText(html) {
  return html.replace(/<(del|s|strike)[^>]*>[\s\S]*?<\/\1>/gi, " ").replace(/<small[^>]*>[\s\S]*?<\/small>/gi, " ").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim();
}
var MONTH_NUM = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function normalizePromoText(s) {
  return s.replace(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})\b/gi, (_, mon, day) => `${MONTH_NUM[mon.toLowerCase()]}.${day}`).replace(/\bEnds\b/gi, "End");
}
function parsePrice(str) {
  const s = (str || "").trim();
  if (!s || /^(-|null|n\/a|—|–)$/i.test(s)) return null;
  const m = s.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  if (!m) return null;
  const num = parseFloat(m[0]);
  return isNaN(num) ? null : num;
}
function parseCount(str) {
  const s = (str || "").replace(/[,\s]/g, "");
  if (!s || s === "-" || s === "\u2014" || s === "\u2013") return 0;
  const m = s.match(/^([\d.]+)k$/i);
  if (m) return Math.round(parseFloat(m[1]) * 1e3);
  const num = parseInt(s, 10);
  return isNaN(num) ? 0 : num;
}
function normalizeName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function generateId(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function extractTables(html) {
  const tables = [];
  const re = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  let m;
  while ((m = re.exec(html)) !== null) tables.push(m[1]);
  return tables;
}
function extractRows(tableHtml) {
  const rows = [];
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let rm;
  while ((rm = rowRe.exec(tableHtml)) !== null) {
    const cells = [];
    const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
    let cm;
    while ((cm = cellRe.exec(rm[1])) !== null) cells.push(cleanText(cm[1]));
    if (cells.length > 0) rows.push(cells);
  }
  return rows;
}
function parseCell(html) {
  const om = html.match(/<(?:del|s|strike)[^>]*>([\s\S]*?)<\/(?:del|s|strike)>/i);
  const nm = html.match(/<small[^>]*>([\s\S]*?)<\/small>/i);
  return {
    text: cleanText(html),
    original: om ? cleanText(om[1]) : null,
    note: nm ? cleanText(nm[1]) : null
  };
}
function extractRichRows(tableHtml) {
  const rows = [];
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let rm;
  while ((rm = rowRe.exec(tableHtml)) !== null) {
    const cells = [];
    const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
    let cm;
    while ((cm = cellRe.exec(rm[1])) !== null) cells.push(parseCell(cm[1]));
    if (cells.length > 0) rows.push(cells);
  }
  return rows;
}
function tableHeaderText(tableHtml) {
  const m = tableHtml.match(/<tr[^>]*>([\s\S]*?)<\/tr>/i);
  if (!m) return "";
  const cells = [];
  const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
  let cm;
  while ((cm = cellRe.exec(m[1])) !== null) cells.push(cleanText(cm[1]));
  return cells.join(" ").toLowerCase();
}
function normLabel(s) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function findCol(headers, must) {
  return headers.findIndex((h) => must.every((k) => h.includes(k)));
}
function findColAny(headers, groups) {
  for (const must of groups) {
    const i = findCol(headers, must);
    if (i >= 0) return i;
  }
  return -1;
}
function extractLinks(html) {
  const links = [];
  const re = /<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const href = m[1];
    if (href.startsWith("http") || href.startsWith("/")) links.push(href);
  }
  return links;
}
var PricingError = class extends Error {
  kind;
  constructor(kind, message) {
    super(message);
    this.kind = kind;
    this.name = "PricingError";
  }
};
function parsePricingHtml(html) {
  const tables = extractTables(html);
  if (tables.length < 4) throw new PricingError("format", "Required tables not found");
  const limitTable = tables.find((t2) => {
    const h = tableHeaderText(t2);
    return h.includes("requests per") || h.includes("hour") && h.includes("week") || h.includes("\u5C0F\u65F6") && h.includes("\u5468");
  });
  const priceTable = tables.find((t2) => {
    const h = tableHeaderText(t2);
    return h.includes("input") && h.includes("output") && h.includes("cached") || h.includes("\u8F93\u5165") && h.includes("\u8F93\u51FA");
  });
  const endpointTable = tables.find((t2) => {
    const h = tableHeaderText(t2);
    return h.includes("endpoint") || h.includes("model id") || h.includes("\u7AEF\u70B9");
  });
  const retentionTable = tables.find((t2) => {
    const h = tableHeaderText(t2);
    return h.includes("training") && h.includes("retention") || h.includes("\u4FDD\u7559");
  });
  if (!limitTable || !priceTable || !endpointTable || !retentionTable) {
    throw new PricingError("format", "Required tables not found");
  }
  const priceRows = extractRichRows(priceTable);
  const limitRows = extractRichRows(limitTable);
  const endpointRows = extractRows(endpointTable);
  const retentionRows = extractRows(retentionTable);
  const ph = (priceRows[0] ?? []).map((c) => normLabel(c.text));
  const lh = (limitRows[0] ?? []).map((c) => normLabel(c.text));
  const pNameIdx = findColAny(ph, [["model"], ["\u6A21\u578B"]]);
  const pName = pNameIdx >= 0 ? pNameIdx : 0;
  const pInput = findColAny(ph, [["input"], ["\u8F93\u5165"]]);
  const pOutput = findColAny(ph, [["output"], ["\u8F93\u51FA"]]);
  const pRead = findColAny(ph, [["cached", "read"], ["\u7F13\u5B58", "\u8BFB"], ["read"]]);
  const pWrite = findColAny(ph, [["cached", "write"], ["\u7F13\u5B58", "\u5199"], ["write"]]);
  const pCapRaw = findColAny(ph, [["usage"], ["monthlylimit"], ["limit"], ["\u9650\u989D"]]);
  const pCap = pCapRaw >= 0 ? pCapRaw : 5;
  const lNameIdx = findColAny(lh, [["model"], ["\u6A21\u578B"]]);
  const lName = lNameIdx >= 0 ? lNameIdx : 0;
  const l5Raw = findColAny(lh, [["5"]]);
  const l5 = l5Raw >= 0 ? l5Raw : 1;
  const lWeekRaw = findColAny(lh, [["week"], ["\u5468"]]);
  const lWeek = lWeekRaw >= 0 ? lWeekRaw : 2;
  const lMonthRaw = findColAny(lh, [["month"], ["\u6708"]]);
  const lMonth = lMonthRaw >= 0 ? lMonthRaw : 3;
  if (pInput < 0 || pOutput < 0) throw new PricingError("format", "price columns not found");
  const limitMap = /* @__PURE__ */ new Map();
  for (const row of limitRows.slice(1)) {
    if (row.length > lName) limitMap.set(normalizeName(row[lName].text), row);
  }
  const endpointMap = /* @__PURE__ */ new Map();
  for (const row of endpointRows.slice(1)) {
    if (row.length >= 4) endpointMap.set(normalizeName(row[0]), row);
  }
  const retentionMap = /* @__PURE__ */ new Map();
  for (const row of retentionRows.slice(1)) {
    if (row.length >= 3) retentionMap.set(normalizeName(row[0]), row);
  }
  const priceGroupMap = /* @__PURE__ */ new Map();
  const priceMaxCol = Math.max(pName, pInput, pOutput, pRead, pWrite);
  for (const row of priceRows.slice(1)) {
    if (row.length <= priceMaxCol) continue;
    const rawName = row[pName].text;
    const m = rawName.match(/^(.*?)\s*[（(]\s*([^（()]*?)\s*[)）]\s*$/);
    const baseName = m ? m[1].trim() : rawName.trim();
    const variant = m ? m[2].trim() : "";
    const key = normalizeName(baseName);
    if (!priceGroupMap.has(key)) priceGroupMap.set(key, []);
    priceGroupMap.get(key).push({ baseName, variant, row });
  }
  const modelMap = /* @__PURE__ */ new Map();
  const limitMaxCol = Math.max(lName, l5, lWeek, lMonth);
  for (const row of limitRows.slice(1)) {
    if (row.length <= limitMaxCol) continue;
    const name = row[lName].text;
    const key = normalizeName(name);
    const id = generateId(name);
    const group = priceGroupMap.get(key);
    const endpointRow = endpointMap.get(key);
    const retentionRow = retentionMap.get(key);
    const variants = (group ?? []).map((g) => ({
      label: g.variant || "default",
      pricing: {
        input: parsePrice(g.row[pInput].text),
        output: parsePrice(g.row[pOutput].text),
        cachedRead: pRead >= 0 ? parsePrice(g.row[pRead].text) : null,
        cachedWrite: pWrite >= 0 ? parsePrice(g.row[pWrite].text) : null
      }
    }));
    const allInputs = variants.map((v) => v.pricing.input).filter((v) => v !== null);
    const allOutputs = variants.map((v) => v.pricing.output).filter((v) => v !== null);
    const allReads = variants.map((v) => v.pricing.cachedRead).filter((v) => v !== null);
    const allWrites = variants.map((v) => v.pricing.cachedWrite).filter((v) => v !== null);
    const note = row[lName].note;
    const mulM = note ? note.match(/^\s*(\d+(?:\.\d+)?)\s*[x×]/i) : null;
    const endM = note ? note.match(/(?:ends?|until|至|止)\s*(.+)$/i) : null;
    const promo = note ? { label: normalizePromoText(note), multiplier: mulM ? Number(mulM[1]) : null, endsAt: endM ? normalizePromoText(endM[1].trim()) : null } : null;
    const hasOrig = row[l5].original || row[lWeek].original || row[lMonth].original;
    const originalLimits = hasOrig ? {
      fiveHour: parseCount(row[l5].original ?? ""),
      weekly: parseCount(row[lWeek].original ?? ""),
      monthly: parseCount(row[lMonth].original ?? "")
    } : null;
    const model = {
      id,
      name,
      variants,
      pricing: {
        input: variants.length === 1 ? variants[0].pricing.input : allInputs.length ? Math.min(...allInputs) : null,
        output: variants.length === 1 ? variants[0].pricing.output : allOutputs.length ? Math.min(...allOutputs) : null,
        cachedRead: variants.length === 1 ? variants[0].pricing.cachedRead : allReads.length ? Math.min(...allReads) : null,
        cachedWrite: variants.length === 1 ? variants[0].pricing.cachedWrite : allWrites.length ? Math.min(...allWrites) : null
      },
      limits: {
        fiveHour: parseCount(row[l5].text),
        weekly: parseCount(row[lWeek].text),
        monthly: parseCount(row[lMonth].text)
      },
      usageLimit: group && pCap >= 0 && group[0].row.length > pCap ? parsePrice(group[0].row[pCap].text) : null,
      originalUsageLimit: group && pCap >= 0 && group[0].row.length > pCap ? parsePrice(group[0].row[pCap].original ?? "") : null,
      promo,
      originalLimits,
      endpoint: endpointRow ? extractLinks(endpointRow.join(" "))[0] || "" : "",
      sdk: endpointRow ? endpointRow[3] || "" : "",
      training: retentionRow ? retentionRow[1] || "" : "",
      retention: retentionRow ? retentionRow[2] || "" : ""
    };
    if (modelMap.has(key)) {
      const existing = modelMap.get(key);
      const merged = new Map(existing.variants.map((v) => [v.label, v]));
      for (const v of model.variants) if (!merged.has(v.label)) merged.set(v.label, v);
      const mv = [...merged.values()];
      existing.variants = mv;
      if (mv.length === 1) existing.pricing = mv[0].pricing;
      modelMap.set(key, existing);
    } else {
      modelMap.set(key, model);
    }
  }
  const models = [...modelMap.values()];
  if (models.length === 0) throw new PricingError("format", "no models parsed");
  return { fetchTime: (/* @__PURE__ */ new Date()).toISOString(), models };
}
async function fetchPricing() {
  const docsUrl = loadConfig().docsUrl || DEFAULT_DOCS_URL;
  let res;
  try {
    res = await fetch(docsUrl, {
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "accept": "text/html"
      },
      signal: AbortSignal.timeout(15e3)
    });
  } catch (e) {
    throw new PricingError("network", `network: ${e instanceof Error ? e.message : String(e)}`);
  }
  if (!res.ok) throw new PricingError("http", `HTTP ${res.status}`);
  const html = await res.text();
  try {
    return parsePricingHtml(html);
  } catch (e) {
    if (e instanceof PricingError && e.kind === "format") {
      try {
        writeFileSync2(join2(PRICING_DIR, "go-pricing-last.html"), html, "utf8");
      } catch {
      }
    }
    throw e;
  }
}
function comparePricing(oldData, newData) {
  const changes = [];
  if (!oldData || oldData.models.length === 0) {
    return {
      hasChanges: true,
      changes: newData.models.map((m) => ({ type: "added", modelId: m.id, modelName: m.name, newValue: m })),
      summary: { total: newData.models.length, added: newData.models.length, removed: 0, priceChanges: 0, limitChanges: 0 }
    };
  }
  const oldIndex = new Map(oldData.models.map((m) => [m.id, m]));
  for (const newModel of newData.models) {
    const oldModel = oldIndex.get(newModel.id);
    if (!oldModel) {
      changes.push({ type: "added", modelId: newModel.id, modelName: newModel.name, newValue: newModel });
      continue;
    }
    const priceChanges = [];
    const limitChanges = [];
    for (const field of ["input", "output", "cachedRead", "cachedWrite"]) {
      if (oldModel.pricing[field] !== newModel.pricing[field]) {
        priceChanges.push({
          field: `pricing.${field}`,
          oldValue: oldModel.pricing[field],
          newValue: newModel.pricing[field],
          changeType: changeType(oldModel.pricing[field], newModel.pricing[field])
        });
      }
    }
    if (priceChanges.length > 0) {
      changes.push({ type: "pricing", modelId: newModel.id, modelName: newModel.name, changes: priceChanges });
    }
    for (const field of ["fiveHour", "weekly", "monthly"]) {
      if (oldModel.limits[field] !== newModel.limits[field]) {
        limitChanges.push({
          field: `limits.${field}`,
          oldValue: oldModel.limits[field],
          newValue: newModel.limits[field],
          changeType: changeType(oldModel.limits[field], newModel.limits[field])
        });
      }
    }
    if (limitChanges.length > 0) {
      changes.push({ type: "limits", modelId: newModel.id, modelName: newModel.name, changes: limitChanges });
    }
    if (oldModel.usageLimit !== newModel.usageLimit) {
      changes.push({
        type: "usageLimit",
        modelId: newModel.id,
        modelName: newModel.name,
        changes: [{
          field: "usageLimit",
          oldValue: oldModel.usageLimit,
          newValue: newModel.usageLimit,
          changeType: changeType(oldModel.usageLimit, newModel.usageLimit)
        }]
      });
    }
    oldIndex.delete(newModel.id);
  }
  for (const [id, oldModel] of oldIndex) {
    changes.push({ type: "removed", modelId: id, modelName: oldModel.name, oldValue: oldModel });
  }
  const summary = { total: changes.length, added: 0, removed: 0, priceChanges: 0, limitChanges: 0 };
  for (const c of changes) {
    if (c.type === "added") summary.added++;
    else if (c.type === "removed") summary.removed++;
    else if (c.type === "pricing") summary.priceChanges++;
    else if (c.type === "limits" || c.type === "usageLimit") summary.limitChanges++;
  }
  return { hasChanges: changes.length > 0, changes, summary };
}
function changeType(oldVal, newVal) {
  if (oldVal === null && newVal !== null) return "added";
  if (oldVal !== null && newVal === null) return "removed";
  if (newVal !== null && oldVal !== null && newVal > oldVal) return "increase";
  if (newVal !== null && oldVal !== null && newVal < oldVal) return "decrease";
  return "unchanged";
}
function loadPricingStore() {
  try {
    const data = JSON.parse(readFileSync2(PRICING_FILE, "utf8"));
    if (data && Array.isArray(data.current?.models)) return data;
  } catch {
  }
  return { lastFetch: "", current: { fetchTime: "", models: [] }, previous: null, history: [] };
}
function savePricingStore(store) {
  try {
    mkdirSync2(dirname2(PRICING_FILE), { recursive: true });
    writeFileSync2(PRICING_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
  }
}
function updatePricingStore(newData) {
  const store = loadPricingStore();
  const compare = comparePricing(store.current.models.length > 0 ? store.current : null, newData);
  const prev = store.current;
  const history = compare.changes.length > 0 ? [{ fetchTime: newData.fetchTime, changes: compare.changes, summary: compare.summary }, ...store.history].slice(0, Math.max(1, loadConfig().historyLimit || 50)) : store.history;
  const newStore = {
    lastFetch: newData.fetchTime,
    current: newData,
    previous: prev.models.length > 0 ? prev : null,
    history
  };
  savePricingStore(newStore);
  return newStore;
}

// src/sources.ts
var serverRpcUsageSource = {
  name: "server-rpc",
  fetchAggregate: fetchUsage,
  fetchBreakdown: fetchUsageBreakdown
};
var docsHtmlPricingSource = {
  name: "docs-html",
  fetch: fetchPricing
};
function getUsageSource() {
  return serverRpcUsageSource;
}
function getPricingSource() {
  return docsHtmlPricingSource;
}

// src/hooks.ts
import { createSignal as createSignal2, createEffect, onCleanup } from "solid-js";
function useThemeColors(theme) {
  const [pal, setPal] = createSignal2({ ...FALLBACK });
  createEffect(() => {
    const th = theme;
    const p = { ...FALLBACK };
    for (const k of Object.keys(FALLBACK)) {
      const h = hex(th?.[k]);
      if (h) p[k] = h;
    }
    setPal(p);
  });
  return () => pal();
}
function usePanelBox(onWidthChange) {
  const [panelWidth, setPanelWidth] = createSignal2(24);
  let boxEl;
  let resizeTimeout = null;
  const boxRef = (el) => {
    boxEl = el;
  };
  const onSizeChange = () => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (!boxEl) return;
      const w = Math.max(20, boxEl.width ?? 24);
      if (w !== panelWidth()) {
        setPanelWidth(w);
        onWidthChange?.();
      }
    }, 100);
  };
  const syncPanelWidth = () => {
    if (!boxEl) return false;
    const w = Math.max(20, boxEl.width ?? 24);
    if (w !== panelWidth()) {
      setPanelWidth(w);
      onWidthChange?.();
    }
    return boxEl.width > 0;
  };
  onCleanup(() => {
    if (resizeTimeout) {
      clearTimeout(resizeTimeout);
      resizeTimeout = null;
    }
  });
  return { boxRef, panelWidth, onSizeChange, syncPanelWidth };
}

// src/panels/GoUsagePanel.tsx
function GoUsagePanel(props) {
  const [usage, setUsage] = createSignal3(null);
  const [open, setOpen] = createSignal3(true);
  const [error, setError] = createSignal3("");
  const [configured, setConfigured] = createSignal3(true);
  const [lastUpdated, setLastUpdated] = createSignal3("");
  const [cfg, setCfg] = createSignal3(loadConfig());
  const [detailRanges, setDetailRanges] = createSignal3(/* @__PURE__ */ new Set());
  const [modelUsage, setModelUsage] = createSignal3({});
  const [uiTick, setUiTick] = createSignal3(0);
  createEffect2(() => {
    void configTick();
    setCfg(loadConfig());
  });
  const {
    boxRef,
    panelWidth,
    onSizeChange
  } = usePanelBox();
  let abortController = null;
  let isRefreshing = false;
  const breakdownAborts = /* @__PURE__ */ new Set();
  function cleanupPendingRequest() {
    if (abortController) {
      abortController.abort();
      abortController = null;
    }
  }
  async function refresh() {
    if (isRefreshing) return false;
    const cfg2 = loadConfig();
    if (!cfg2.workspaceId || !cfg2.authCookie) {
      setConfigured(false);
      setUsage(null);
      setError("");
      return false;
    }
    setConfigured(true);
    abortController?.abort();
    abortController = new AbortController();
    const signal = abortController.signal;
    isRefreshing = true;
    try {
      const u = await getUsageSource().fetchAggregate(cfg2.workspaceId, cfg2.authCookie, signal);
      if (signal.aborted) return false;
      if (u === null) {
        setError(t("queryFailed"));
        return false;
      }
      if (u.error === "cookie_expired") {
        setError(t("cookieExpired"));
        return false;
      }
      if (u.error === "not_configured") {
        setConfigured(false);
        return false;
      }
      setUsage(u);
      setLastUpdated((/* @__PURE__ */ new Date()).toLocaleTimeString());
      setError("");
      detailRanges().forEach((r) => refreshModelUsage(r));
      setTimeout(() => setUiTick((v) => v + 1), 150);
      setTimeout(() => setUiTick((v) => v + 1), 500);
      return true;
    } catch {
      setError(t("queryFailed"));
      return false;
    } finally {
      isRefreshing = false;
    }
  }
  onMount(() => {
    createEffect2(() => {
      void configTick();
      let cancelled = false;
      let timer = null;
      let failures = 0;
      const schedule = async () => {
        const ok = await refresh();
        if (cancelled) return;
        failures = ok ? 0 : failures + 1;
        const base = loadConfig().refreshIntervalMs;
        const delay = failures >= 3 ? Math.min(base * 5, 6e5) : base;
        timer = setTimeout(schedule, delay);
        timer.unref?.();
      };
      schedule();
      onCleanup2(() => {
        cancelled = true;
        if (timer) clearTimeout(timer);
      });
    });
    onCleanup2(() => {
      cleanupPendingRequest();
      breakdownAborts.forEach((c) => c.abort());
      breakdownAborts.clear();
    });
  });
  const colors = useThemeColors(props.theme);
  const barW = () => Math.max(4, Math.min(12, panelWidth() - 34));
  const colorFor = (percent) => {
    const c = colors();
    if (percent >= WARN_THRESHOLD * 100) return c.error;
    if (percent >= 50) return c.warning;
    return c.success;
  };
  const fmtUsd = (v, d = 2) => `$${(v / 1e8).toFixed(d)}`;
  const fmtPct = (v) => `${Math.round(v * 10) / 10}%`;
  const padEnd = (s, w) => {
    const cur = visualWidth(s);
    return cur >= w ? s : s + " ".repeat(w - cur);
  };
  const padStart = (s, w) => {
    const cur = visualWidth(s);
    return cur >= w ? s : " ".repeat(w - cur) + s;
  };
  const abbrevName = (name, maxLen) => {
    if (visualWidth(name) <= maxLen) return name;
    let out = "";
    let w = 0;
    for (const c of name) {
      const cw = visualWidth(c);
      if (w + cw > maxLen - 1) break;
      out += c;
      w += cw;
    }
    return out + "\u2026";
  };
  async function refreshModelUsage(range) {
    const cfg2 = loadConfig();
    if (!cfg2.workspaceId || !cfg2.authCookie) return;
    const ctrl = new AbortController();
    breakdownAborts.add(ctrl);
    try {
      const data = await getUsageSource().fetchBreakdown(cfg2.workspaceId, cfg2.authCookie, range, ctrl.signal);
      setModelUsage((prev) => ({
        ...prev,
        [range]: data
      }));
    } finally {
      breakdownAborts.delete(ctrl);
    }
  }
  function toggleDetail(range) {
    setDetailRanges((prev) => {
      const next = new Set(prev);
      if (next.has(range)) next.delete(range);
      else next.add(range);
      return next;
    });
    if (modelUsage()[range] === void 0 || modelUsage()[range] === null) refreshModelUsage(range);
    setTimeout(() => setUiTick((v) => v + 1), 150);
    setTimeout(() => setUiTick((v) => v + 1), 500);
  }
  const renderModelUsageTable = (range) => {
    const st = modelUsage()[range];
    if (st === void 0) return [(() => {
      var _el$ = _$createElement("text");
      _$setProp(_el$, "selectable", false);
      _$insert(_el$, () => t("loading"));
      _$effect((_$p) => _$setProp(_el$, "fg", colors().muted, _$p));
      return _el$;
    })()];
    if (st === null) return [(() => {
      var _el$2 = _$createElement("text");
      _$setProp(_el$2, "selectable", false);
      _$insert(_el$2, () => t("queryFailed"));
      _$effect((_$p) => _$setProp(_el$2, "fg", colors().muted, _$p));
      return _el$2;
    })()];
    if (st.rows.length === 0) return [(() => {
      var _el$3 = _$createElement("text");
      _$setProp(_el$3, "selectable", false);
      _$insert(_el$3, () => t("noData"));
      _$effect((_$p) => _$setProp(_el$3, "fg", colors().muted, _$p));
      return _el$3;
    })()];
    try {
      const avail = Math.max(12, panelWidth() - 4);
      const pctW = Math.max(visualWidth(t("usageColPct")), ...st.rows.map((r) => visualWidth(fmtPct(r.contributionPercent))));
      const nameW = Math.max(4, avail - pctW - 1);
      const labelW = Math.max(visualWidth(t("usageColCost")), visualWidth(t("usageColQuota")));
      const lines = [(() => {
        var _el$4 = _$createElement("text");
        _$setProp(_el$4, "selectable", false);
        _$insert(_el$4, () => padEnd(t("usageColModel"), nameW) + " " + padStart(t("usageColPct"), pctW));
        _$effect((_$p) => _$setProp(_el$4, "fg", colors().muted, _$p));
        return _el$4;
      })()];
      for (const r of st.rows) {
        const pct = fmtPct(r.contributionPercent);
        const cost = fmtUsd(r.cost, 4);
        const quota = fmtUsd(r.multiplier > 0 ? st.limit / r.multiplier : 0);
        lines.push((() => {
          var _el$5 = _$createElement("text");
          _$setProp(_el$5, "selectable", false);
          _$insert(_el$5, () => padEnd(abbrevName(r.name, nameW), nameW) + " " + padStart(pct, pctW));
          _$effect((_$p) => _$setProp(_el$5, "fg", colors().text, _$p));
          return _el$5;
        })(), (() => {
          var _el$6 = _$createElement("text");
          _$setProp(_el$6, "selectable", false);
          _$insert(_el$6, () => "  " + padEnd(t("usageColCost"), labelW) + "  " + cost);
          _$effect((_$p) => _$setProp(_el$6, "fg", colors().muted, _$p));
          return _el$6;
        })(), (() => {
          var _el$7 = _$createElement("text");
          _$setProp(_el$7, "selectable", false);
          _$insert(_el$7, () => "  " + padEnd(t("usageColQuota"), labelW) + "  " + quota);
          _$effect((_$p) => _$setProp(_el$7, "fg", colors().muted, _$p));
          return _el$7;
        })());
      }
      return lines;
    } catch (e) {
      return [(() => {
        var _el$8 = _$createElement("text");
        _$setProp(_el$8, "selectable", false);
        _$insert(_el$8, () => `${t("queryFailed")} ${e}`);
        _$effect((_$p) => _$setProp(_el$8, "fg", colors().error, _$p));
        return _el$8;
      })()];
    }
  };
  const renderUsageBlock = (range, label, u) => {
    void uiTick();
    const isOpen = detailRanges().has(range);
    return (() => {
      var _el$9 = _$createElement("box"), _el$0 = _$createElement("text");
      _$insertNode(_el$9, _el$0);
      _$setProp(_el$9, "flexDirection", "column");
      _$setProp(_el$9, "gap", 0);
      _$insert(_el$9, () => renderRow(label, u), _el$0);
      _$setProp(_el$0, "height", 1);
      _$setProp(_el$0, "selectable", false);
      _$setProp(_el$0, "onMouseUp", (e) => {
        e.preventDefault();
        toggleDetail(range);
      });
      _$insert(_el$0, () => isOpen ? t("hideDetails") : t("showDetails"));
      _$insert(_el$9, () => isOpen ? renderModelUsageTable(range) : null, null);
      _$effect((_$p) => _$setProp(_el$0, "fg", colors().muted, _$p));
      return _el$9;
    })();
  };
  const renderRow = (label, u) => {
    const labelW = visualWidth(label);
    const pad = Math.max(0, 9 - labelW);
    return (() => {
      var _el$1 = _$createElement("text"), _el$10 = _$createElement("span"), _el$11 = _$createElement("span"), _el$12 = _$createElement("span"), _el$13 = _$createElement("span"), _el$15 = _$createElement("span"), _el$16 = _$createTextNode(`%`), _el$17 = _$createElement("span"), _el$18 = _$createTextNode(` `);
      _$insertNode(_el$1, _el$10);
      _$insertNode(_el$1, _el$11);
      _$insertNode(_el$1, _el$12);
      _$insertNode(_el$1, _el$13);
      _$insertNode(_el$1, _el$15);
      _$insertNode(_el$1, _el$17);
      _$setProp(_el$1, "height", 1);
      _$setProp(_el$1, "selectable", false);
      _$insert(_el$10, label);
      _$insert(_el$11, () => " ".repeat(pad + 1));
      _$insert(_el$12, () => progressBar(u.usagePercent, barW()));
      _$insertNode(_el$13, _$createTextNode(` `));
      _$insertNode(_el$15, _el$16);
      _$insert(_el$15, () => u.usagePercent, _el$16);
      _$insertNode(_el$17, _el$18);
      _$insert(_el$17, () => formatReset(u.resetInSec), null);
      _$effect((_p$) => {
        var _v$ = {
          fg: colors().text
        }, _v$2 = {
          fg: colorFor(u.usagePercent)
        }, _v$3 = {
          fg: colorFor(u.usagePercent)
        }, _v$4 = {
          fg: colors().muted
        };
        _v$ !== _p$.e && (_p$.e = _$setProp(_el$10, "style", _v$, _p$.e));
        _v$2 !== _p$.t && (_p$.t = _$setProp(_el$12, "style", _v$2, _p$.t));
        _v$3 !== _p$.a && (_p$.a = _$setProp(_el$15, "style", _v$3, _p$.a));
        _v$4 !== _p$.o && (_p$.o = _$setProp(_el$17, "style", _v$4, _p$.o));
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      });
      return _el$1;
    })();
  };
  const sep = () => "\u2500".repeat(Math.max(1, panelWidth() - 4));
  return _$createComponent(Show, {
    get when() {
      return termCols() >= SIDEBAR_MIN_COLS;
    },
    get children() {
      var _el$19 = _$createElement("box"), _el$20 = _$createElement("text"), _el$21 = _$createElement("span"), _el$22 = _$createElement("span"), _el$23 = _$createElement("b"), _el$24 = _$createElement("span"), _el$25 = _$createTextNode(` v`);
      _$insertNode(_el$19, _el$20);
      _$use(boxRef, _el$19);
      _$setProp(_el$19, "border", true);
      _$setProp(_el$19, "paddingLeft", 1);
      _$setProp(_el$19, "paddingRight", 1);
      _$setProp(_el$19, "flexDirection", "column");
      _$setProp(_el$19, "gap", 0);
      _$setProp(_el$19, "onSizeChange", onSizeChange);
      _$insertNode(_el$20, _el$21);
      _$insertNode(_el$20, _el$22);
      _$insertNode(_el$20, _el$24);
      _$setProp(_el$20, "selectable", false);
      _$setProp(_el$20, "onMouseUp", (e) => {
        e.preventDefault();
        setOpen((o) => !o);
      });
      _$insert(_el$21, () => open() ? "\u25BC " : "\u25B6 ");
      _$insertNode(_el$22, _el$23);
      _$insert(_el$23, () => t("panelTitle"));
      _$insertNode(_el$24, _el$25);
      _$insert(_el$24, VERSION, null);
      _$insert(_el$20, _$createComponent(Show, {
        get when() {
          return _$memo(() => !!!open())() && usage();
        },
        get children() {
          var _el$26 = _$createElement("span"), _el$27 = _$createTextNode(`  `), _el$28 = _$createTextNode(` `), _el$29 = _$createTextNode(`%`);
          _$insertNode(_el$26, _el$27);
          _$insertNode(_el$26, _el$28);
          _$insertNode(_el$26, _el$29);
          _$insert(_el$26, () => t("weeklyShort"), _el$28);
          _$insert(_el$26, () => usage().weeklyUsage.usagePercent, _el$29);
          _$effect((_$p) => _$setProp(_el$26, "style", {
            fg: colorFor(usage().weeklyUsage.usagePercent)
          }, _$p));
          return _el$26;
        }
      }), null);
      _$insert(_el$19, _$createComponent(Show, {
        get when() {
          return open();
        },
        get children() {
          return [(() => {
            var _el$30 = _$createElement("text");
            _$setProp(_el$30, "selectable", false);
            _$insert(_el$30, sep);
            _$effect((_$p) => _$setProp(_el$30, "fg", colors().muted, _$p));
            return _el$30;
          })(), _$createComponent(Show, {
            get when() {
              return !configured();
            },
            get children() {
              return [(() => {
                var _el$31 = _$createElement("text");
                _$setProp(_el$31, "selectable", false);
                _$insert(_el$31, () => t("notConfigured"));
                _$effect((_$p) => _$setProp(_el$31, "fg", colors().warning, _$p));
                return _el$31;
              })(), (() => {
                var _el$32 = _$createElement("text");
                _$setProp(_el$32, "selectable", false);
                _$insert(_el$32, () => t("notConfiguredHint"));
                _$effect((_$p) => _$setProp(_el$32, "fg", colors().muted, _$p));
                return _el$32;
              })()];
            }
          }), _$createComponent(Show, {
            get when() {
              return _$memo(() => !!configured())() && error();
            },
            get fallback() {
              return _$createComponent(Show, {
                get when() {
                  return _$memo(() => !!configured())() && usage();
                },
                get fallback() {
                  return _$createComponent(Show, {
                    get when() {
                      return configured();
                    },
                    get children() {
                      var _el$39 = _$createElement("text");
                      _$setProp(_el$39, "selectable", false);
                      _$insert(_el$39, () => t("loading"));
                      _$effect((_$p) => _$setProp(_el$39, "fg", colors().muted, _$p));
                      return _el$39;
                    }
                  });
                },
                get children() {
                  return [_$memo(() => renderUsageBlock("rolling", t("rowRolling"), usage().rollingUsage)), _$memo(() => renderUsageBlock("weekly", t("rowWeekly"), usage().weeklyUsage)), _$memo(() => renderUsageBlock("monthly", t("rowMonthly"), usage().monthlyUsage)), (() => {
                    var _el$35 = _$createElement("text"), _el$36 = _$createElement("span"), _el$37 = _$createTextNode(` `), _el$38 = _$createElement("span");
                    _$insertNode(_el$35, _el$36);
                    _$insertNode(_el$35, _el$38);
                    _$setProp(_el$35, "selectable", false);
                    _$insertNode(_el$36, _el$37);
                    _$insert(_el$36, () => t("updatedAt"), _el$37);
                    _$insert(_el$38, lastUpdated);
                    _$effect((_p$) => {
                      var _v$9 = {
                        fg: colors().muted
                      }, _v$0 = {
                        fg: colors().muted
                      };
                      _v$9 !== _p$.e && (_p$.e = _$setProp(_el$36, "style", _v$9, _p$.e));
                      _v$0 !== _p$.t && (_p$.t = _$setProp(_el$38, "style", _v$0, _p$.t));
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0
                    });
                    return _el$35;
                  })()];
                }
              });
            },
            get children() {
              return [(() => {
                var _el$33 = _$createElement("text");
                _$setProp(_el$33, "selectable", false);
                _$insert(_el$33, error);
                _$effect((_$p) => _$setProp(_el$33, "fg", colors().error, _$p));
                return _el$33;
              })(), (() => {
                var _el$34 = _$createElement("text");
                _$setProp(_el$34, "selectable", false);
                _$insert(_el$34, () => t("reconfigureHint"));
                _$effect((_$p) => _$setProp(_el$34, "fg", colors().muted, _$p));
                return _el$34;
              })()];
            }
          })];
        }
      }), null);
      _$effect((_p$) => {
        var _v$5 = colors().border, _v$6 = {
          fg: colors().muted
        }, _v$7 = {
          fg: colors().primary
        }, _v$8 = {
          fg: colors().muted
        };
        _v$5 !== _p$.e && (_p$.e = _$setProp(_el$19, "borderColor", _v$5, _p$.e));
        _v$6 !== _p$.t && (_p$.t = _$setProp(_el$21, "style", _v$6, _p$.t));
        _v$7 !== _p$.a && (_p$.a = _$setProp(_el$22, "style", _v$7, _p$.a));
        _v$8 !== _p$.o && (_p$.o = _$setProp(_el$24, "style", _v$8, _p$.o));
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      });
      return _el$19;
    }
  });
}

// src/panels/PricePanel.tsx
import { createComponent as _$createComponent2 } from "@opentui/solid";
import { createTextNode as _$createTextNode2 } from "@opentui/solid";
import { use as _$use2 } from "@opentui/solid";
import { insertNode as _$insertNode2 } from "@opentui/solid";
import { effect as _$effect2 } from "@opentui/solid";
import { memo as _$memo2 } from "@opentui/solid";
import { insert as _$insert2 } from "@opentui/solid";
import { setProp as _$setProp2 } from "@opentui/solid";
import { createElement as _$createElement2 } from "@opentui/solid";
import { createSignal as createSignal4, createEffect as createEffect3, onMount as onMount2, onCleanup as onCleanup3, Show as Show2, untrack } from "solid-js";
function PricePanel(props) {
  const [open, setOpen] = createSignal4(true);
  const [pricingStore, setPricingStore] = createSignal4(null);
  const [priceError, setPriceError] = createSignal4("");
  const [priceLoading, setPriceLoading] = createSignal4(false);
  const [renderTick, setRenderTick] = createSignal4(0);
  const [listReady, setListReady] = createSignal4(false);
  createEffect3(() => {
    const p = sharedPricing();
    if (p && p.models.length > 0) {
      const id = setTimeout(() => setListReady(true), 150);
      onCleanup3(() => clearTimeout(id));
    } else {
      setListReady(false);
    }
  });
  createEffect3(() => {
    if (!(listReady() && sharedPricing())) return;
    const t1 = setTimeout(() => setRenderTick((v) => v + 1), 250);
    const t2 = setTimeout(() => setRenderTick((v) => v + 1), 600);
    const t3 = setTimeout(() => setRenderTick((v) => v + 1), 1e3);
    onCleanup3(() => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    });
  });
  const [changedModels, setChangedModels] = createSignal4(/* @__PURE__ */ new Map());
  const [expandedId, setExpandedId] = createSignal4(null);
  const [cfg, setCfg] = createSignal4(loadConfig());
  createEffect3(() => {
    void configTick();
    setCfg(loadConfig());
  });
  const {
    boxRef,
    panelWidth,
    onSizeChange,
    syncPanelWidth
  } = usePanelBox(() => setRenderTick((v) => v + 1));
  const colors = useThemeColors(props.theme);
  let priceController = null;
  let widthSyncTimer = null;
  onMount2(() => {
    let tries = 0;
    const syncWidth = () => {
      tries++;
      if (syncPanelWidth()) {
        setRenderTick((v) => v + 1);
        widthSyncTimer = setTimeout(() => setRenderTick((v) => v + 1), 150);
        return;
      }
      if (tries < 50) widthSyncTimer = setTimeout(syncWidth, 80);
    };
    widthSyncTimer = setTimeout(syncWidth, 30);
    const pollOwnerToken = {};
    if (claimPricingPoll(pollOwnerToken)) {
      setPricingBootTimer(setTimeout(() => {
        const store = loadPricingStore();
        if (store.current.models.length > 0) {
          setSharedPricing(store.current);
          setPricingStore(store);
        }
        refreshPricing();
        createEffect3(() => {
          void configTick();
          let cancelled = false;
          let failures = 0;
          const schedule = async () => {
            const ok = await untrack(() => refreshPricing());
            if (cancelled) return;
            failures = ok ? 0 : failures + 1;
            const base = loadConfig().pricingIntervalMs;
            const delay = failures >= 3 ? Math.min(base * 5, 6e5) : base;
            setPricingPollTimer(setTimeout(schedule, delay));
            getPricingPollTimer()?.unref?.();
          };
          schedule();
          onCleanup3(() => {
            cancelled = true;
            const tm = getPricingPollTimer();
            if (tm) {
              clearTimeout(tm);
              setPricingPollTimer(null);
            }
          });
        });
      }, 2e3));
    }
    onCleanup3(() => {
      if (widthSyncTimer) clearTimeout(widthSyncTimer);
      releasePricingPoll(pollOwnerToken);
    });
  });
  async function refreshPricing() {
    if (priceLoading()) return false;
    setPriceLoading(true);
    setPriceError("");
    priceController?.abort();
    priceController = new AbortController();
    try {
      const data = await getPricingSource().fetch();
      const store = updatePricingStore(data);
      setSharedPricing(data);
      setPricingStore(store);
      const prev = store.previous;
      if (prev && prev.fetchTime !== data.fetchTime) {
        const diff = comparePricing(prev, data);
        if (diff.hasChanges) {
          const m = /* @__PURE__ */ new Map();
          for (const c of diff.changes) {
            if (c.type === "removed") continue;
            const cat = c.type === "added" ? "added" : c.type === "pricing" ? "pricing" : "limits";
            if (!m.has(c.modelId)) m.set(c.modelId, /* @__PURE__ */ new Set());
            m.get(c.modelId).add(cat);
          }
          setChangedModels(m);
          toastTry(props.api, {
            variant: "info",
            title: t("priceChanged"),
            message: t("priceChangesSummary", {
              t: diff.summary.total,
              a: diff.summary.added,
              r: diff.summary.removed,
              l: diff.summary.limitChanges
            })
          });
        } else {
          setChangedModels(/* @__PURE__ */ new Map());
        }
      } else {
        setChangedModels(/* @__PURE__ */ new Map());
      }
      return true;
    } catch (e) {
      setPriceError(e instanceof PricingError && e.kind === "format" ? t("priceErrorFormat") : t("priceError"));
      return false;
    } finally {
      setPriceLoading(false);
      priceController = null;
    }
  }
  function visualPadEnd(s, w) {
    const cur = visualWidth(s);
    if (cur >= w) return s;
    return s + " ".repeat(w - cur);
  }
  function abbreviateName(name, maxLen) {
    if (visualWidth(name) <= maxLen) return name;
    let out = "";
    let w = 0;
    for (const c of name) {
      const cw = visualWidth(c);
      if (w + cw > maxLen - 1) break;
      out += c;
      w += cw;
    }
    return out + "\u2026";
  }
  function justify(label, value) {
    void renderTick();
    const outer = panelWidth();
    const gauge = Math.max(10, outer - 4);
    const used = visualWidth(label) + visualWidth(value);
    const gap = Math.max(1, gauge - used);
    return label + " ".repeat(gap) + value;
  }
  const recentlyAdded = (id) => (pricingStore()?.history ?? []).some((h) => h.changes.some((c) => c.type === "added" && c.modelId === id));
  function renderLimitRow(m) {
    const cats = changedModels().get(m.id);
    const expanded = expandedId() === m.id;
    const name = abbreviateName(m.name, 18);
    const cap = m.usageLimit != null ? `$${m.usageLimit}` : "";
    const badge = m.promo ? m.promo.multiplier != null ? `${m.promo.multiplier}x` : "*" : "";
    const req = badge + cap || "\u2014";
    const fg = cats?.has("added") ? colors().success : cats?.has("pricing") ? colors().primary : cats?.has("limits") ? colors().warning : colors().text;
    const ind = expanded ? " \u25BE" : " \u25B8";
    const row = (() => {
      var _el$ = _$createElement2("text");
      _$setProp2(_el$, "fg", fg);
      _$setProp2(_el$, "selectable", false);
      _$setProp2(_el$, "onMouseUp", (e) => {
        e.preventDefault();
        setExpandedId(expanded ? null : m.id);
      });
      _$insert2(_el$, () => justify(name, req + ind));
      return _el$;
    })();
    if (!expanded) return row;
    return [row, _$memo2(() => renderPriceDetail(m))];
  }
  function renderPriceDetail(m) {
    const prev = pricingStore()?.previous?.models.find((x) => x.id === m.id);
    const prevVariants = prev?.variants;
    const fmtNumPrice = (n) => `$${n}`;
    const fmtNumLimit = (n) => n === 0 ? "\u2014" : n.toLocaleString("en-US");
    const availW = Math.max(12, panelWidth() - 4);
    const fieldLine = (labelPad, cur, old, numPart, unit, increaseIsGood, oldIsPromo = false) => {
      if (cur == null) {
        return (() => {
          var _el$2 = _$createElement2("text");
          _$setProp2(_el$2, "selectable", false);
          _$insert2(_el$2, labelPad + "-");
          _$effect2((_$p) => _$setProp2(_el$2, "fg", colors().muted, _$p));
          return _el$2;
        })();
      }
      const curText = numPart(cur);
      if (old == null || old === cur) {
        return (() => {
          var _el$3 = _$createElement2("text");
          _$setProp2(_el$3, "selectable", false);
          _$insert2(_el$3, labelPad + curText + unit);
          _$effect2((_$p) => _$setProp2(_el$3, "fg", colors().muted, _$p));
          return _el$3;
        })();
      }
      const up = cur > old;
      const good = increaseIsGood === up;
      const curFg = good ? colors().success : colors().error;
      const arrow = up ? " \u2191" : " \u2193";
      const oldSnippet = oldIsPromo ? t("priceWas", {
        v: numPart(old)
      }) : t("pricePrev", {
        v: numPart(old)
      });
      const showOld = visualWidth(labelPad) + visualWidth(curText + oldSnippet + unit) <= availW;
      return (() => {
        var _el$4 = _$createElement2("text"), _el$5 = _$createElement2("span"), _el$6 = _$createElement2("span"), _el$7 = _$createElement2("span");
        _$insertNode2(_el$4, _el$5);
        _$insertNode2(_el$4, _el$6);
        _$insertNode2(_el$4, _el$7);
        _$setProp2(_el$4, "selectable", false);
        _$insert2(_el$5, labelPad);
        _$setProp2(_el$6, "style", {
          fg: curFg
        });
        _$insert2(_el$6, curText);
        _$insert2(_el$4, showOld ? (() => {
          var _el$8 = _$createElement2("span");
          _$insert2(_el$8, oldSnippet);
          _$effect2((_$p) => _$setProp2(_el$8, "style", {
            fg: colors().muted
          }, _$p));
          return _el$8;
        })() : null, _el$7);
        _$insert2(_el$7, unit);
        _$insert2(_el$4, showOld ? null : (() => {
          var _el$9 = _$createElement2("span");
          _$setProp2(_el$9, "style", {
            fg: curFg
          });
          _$insert2(_el$9, arrow);
          return _el$9;
        })(), null);
        _$effect2((_p$) => {
          var _v$ = {
            fg: colors().muted
          }, _v$2 = {
            fg: colors().muted
          };
          _v$ !== _p$.e && (_p$.e = _$setProp2(_el$5, "style", _v$, _p$.e));
          _v$2 !== _p$.t && (_p$.t = _$setProp2(_el$7, "style", _v$2, _p$.t));
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$4;
      })();
    };
    const pad13 = (s) => visualPadEnd(s, 10);
    const lines = [];
    if (m.promo) {
      const labelPrefix = `  \u251C ${t("pricePromoLabel")}: `;
      const labelMax = Math.max(4, availW - visualWidth(labelPrefix));
      lines.push((() => {
        var _el$0 = _$createElement2("text");
        _$setProp2(_el$0, "selectable", false);
        _$insert2(_el$0, () => labelPrefix + abbreviateName(m.promo.label, labelMax));
        _$effect2((_$p) => _$setProp2(_el$0, "fg", colors().warning, _$p));
        return _el$0;
      })());
    }
    const tiers = m.variants;
    const hasTiers = tiers.length > 1;
    if (tiers.length === 0) {
      lines.push((() => {
        var _el$1 = _$createElement2("text");
        _$setProp2(_el$1, "selectable", false);
        _$insert2(_el$1, () => `  \u251C ${t("noData")}`);
        _$effect2((_$p) => _$setProp2(_el$1, "fg", colors().muted, _$p));
        return _el$1;
      })());
    } else if (hasTiers) {
      tiers.forEach((v, ti) => {
        const isLastTier = ti === tiers.length - 1;
        lines.push((() => {
          var _el$10 = _$createElement2("text");
          _$setProp2(_el$10, "selectable", false);
          _$insert2(_el$10, () => `  \u251C ${t("priceTier")}: ${v.label}`);
          _$effect2((_$p) => _$setProp2(_el$10, "fg", colors().muted, _$p));
          return _el$10;
        })());
        const inner = isLastTier ? " " : "\u2502";
        const prevV = prevVariants?.find((p) => p.label === v.label) ?? prevVariants?.[ti];
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceInput")}:`), v.pricing.input, prevV?.pricing.input ?? null, fmtNumPrice, "/MTok", false));
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceOutput")}:`), v.pricing.output, prevV?.pricing.output ?? null, fmtNumPrice, "/MTok", false));
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceCacheRead")}:`), v.pricing.cachedRead, prevV?.pricing.cachedRead ?? null, fmtNumPrice, "/MTok", false));
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceCacheWrite")}:`), v.pricing.cachedWrite, prevV?.pricing.cachedWrite ?? null, fmtNumPrice, "/MTok", false));
      });
    } else {
      const v = tiers[0];
      lines.push(fieldLine(pad13(`  \u251C ${t("priceInput")}:`), v.pricing.input, prev?.pricing.input ?? null, fmtNumPrice, "/MTok", false));
      lines.push(fieldLine(pad13(`  \u251C ${t("priceOutput")}:`), v.pricing.output, prev?.pricing.output ?? null, fmtNumPrice, "/MTok", false));
      lines.push(fieldLine(pad13(`  \u251C ${t("priceCacheRead")}:`), v.pricing.cachedRead, prev?.pricing.cachedRead ?? null, fmtNumPrice, "/MTok", false));
      lines.push(fieldLine(pad13(`  \u251C ${t("priceCacheWrite")}:`), v.pricing.cachedWrite, prev?.pricing.cachedWrite ?? null, fmtNumPrice, "/MTok", false));
    }
    const orig = m.originalLimits;
    const limitFields = [[t("priceReq5h"), m.limits.fiveHour, orig?.fiveHour ?? prev?.limits.fiveHour ?? null, !!orig], [t("priceReqWeek"), m.limits.weekly, orig?.weekly ?? prev?.limits.weekly ?? null, !!orig], [t("priceReqMonth"), m.limits.monthly, orig?.monthly ?? prev?.limits.monthly ?? null, !!orig]];
    for (const [fl, cur, old, isPromo] of limitFields) {
      lines.push(fieldLine(pad13(`  \u251C ${fl}:`), cur, old, fmtNumLimit, "", true, isPromo));
    }
    if (m.originalUsageLimit != null && m.usageLimit != null) {
      lines.push(fieldLine(pad13(`  \u251C ${t("priceUsage")}:`), m.usageLimit, m.originalUsageLimit, fmtNumPrice, "", true, true));
    }
    const meta = [[t("priceSdk"), m.sdk || "-"], [t("priceRetention"), m.retention || "-"], [t("priceTraining"), m.training || "-"]];
    meta.forEach(([ml, mv], i) => {
      const conn = i < meta.length - 1 ? "\u251C" : "\u2514";
      lines.push((() => {
        var _el$11 = _$createElement2("text");
        _$setProp2(_el$11, "selectable", false);
        _$insert2(_el$11, () => pad13(`  ${conn} ${ml}:`) + mv);
        _$effect2((_$p) => _$setProp2(_el$11, "fg", colors().muted, _$p));
        return _el$11;
      })());
    });
    return lines;
  }
  const sep = () => {
    void renderTick();
    const outer = panelWidth();
    return "\u2500".repeat(Math.max(1, outer - 4));
  };
  return _$createComponent2(Show2, {
    get when() {
      return termCols() >= SIDEBAR_MIN_COLS;
    },
    get children() {
      var _el$12 = _$createElement2("box"), _el$13 = _$createElement2("text"), _el$14 = _$createElement2("span"), _el$15 = _$createElement2("span"), _el$16 = _$createElement2("b"), _el$20 = _$createElement2("span");
      _$insertNode2(_el$12, _el$13);
      _$use2(boxRef, _el$12);
      _$setProp2(_el$12, "border", true);
      _$setProp2(_el$12, "paddingLeft", 1);
      _$setProp2(_el$12, "paddingRight", 1);
      _$setProp2(_el$12, "flexDirection", "column");
      _$setProp2(_el$12, "gap", 0);
      _$setProp2(_el$12, "onSizeChange", onSizeChange);
      _$insertNode2(_el$13, _el$14);
      _$insertNode2(_el$13, _el$15);
      _$insertNode2(_el$13, _el$20);
      _$setProp2(_el$13, "selectable", false);
      _$setProp2(_el$13, "onMouseUp", () => setOpen((o) => !o));
      _$insert2(_el$14, () => open() ? "\u25BC " : "\u25B6 ");
      _$insertNode2(_el$15, _el$16);
      _$insert2(_el$16, () => t("priceTitle"));
      _$insert2(_el$13, _$createComponent2(Show2, {
        get when() {
          return sharedPricing();
        },
        get children() {
          var _el$17 = _$createElement2("span"), _el$18 = _$createTextNode2(` (`), _el$19 = _$createTextNode2(`)`);
          _$insertNode2(_el$17, _el$18);
          _$insertNode2(_el$17, _el$19);
          _$insert2(_el$17, () => sharedPricing().models.length, _el$19);
          _$effect2((_$p) => _$setProp2(_el$17, "style", {
            fg: colors().muted
          }, _$p));
          return _el$17;
        }
      }), _el$20);
      _$insert2(_el$20, () => sep().slice(visualWidth((open() ? "\u25BC " : "\u25B6 ") + t("priceTitle") + (sharedPricing() ? ` (${sharedPricing().models.length})` : ""))));
      _$insert2(_el$12, _$createComponent2(Show2, {
        get when() {
          return open();
        },
        get children() {
          return [(() => {
            var _el$21 = _$createElement2("text");
            _$setProp2(_el$21, "selectable", false);
            _$insert2(_el$21, () => justify(t("priceModelCol"), t("priceReqs")));
            _$effect2((_$p) => _$setProp2(_el$21, "fg", colors().muted, _$p));
            return _el$21;
          })(), (() => {
            var _el$22 = _$createElement2("text");
            _$setProp2(_el$22, "selectable", false);
            _$insert2(_el$22, sep);
            _$effect2((_$p) => _$setProp2(_el$22, "fg", colors().muted, _$p));
            return _el$22;
          })(), _$createComponent2(Show2, {
            get when() {
              return priceLoading() || !sharedPricing();
            },
            get fallback() {
              return _$createComponent2(Show2, {
                get when() {
                  return sharedPricing();
                },
                get fallback() {
                  return (() => {
                    var _el$29 = _$createElement2("text");
                    _$setProp2(_el$29, "selectable", false);
                    _$insert2(_el$29, () => t("priceLoading"));
                    _$effect2((_$p) => _$setProp2(_el$29, "fg", colors().muted, _$p));
                    return _el$29;
                  })();
                },
                get children() {
                  return [_$memo2(() => _$memo2(() => !!listReady())() ? sharedPricing().models.filter((m) => {
                    return cfg().focusModels.length === 0 || cfg().focusModels.includes(m.id) || changedModels().get(m.id)?.has("added") === true || recentlyAdded(m.id);
                  }).map((m) => renderLimitRow(m)) : null), (() => {
                    var _el$24 = _$createElement2("text");
                    _$setProp2(_el$24, "selectable", false);
                    _$insert2(_el$24, () => justify(t("priceUpdated"), new Date(sharedPricing().fetchTime).toLocaleTimeString()));
                    _$effect2((_$p) => _$setProp2(_el$24, "fg", colors().muted, _$p));
                    return _el$24;
                  })(), _$createComponent2(Show2, {
                    get when() {
                      return priceError();
                    },
                    get children() {
                      var _el$25 = _$createElement2("text");
                      _$setProp2(_el$25, "selectable", false);
                      _$insert2(_el$25, priceError);
                      _$effect2((_$p) => _$setProp2(_el$25, "fg", colors().error, _$p));
                      return _el$25;
                    }
                  }), _$createComponent2(Show2, {
                    get when() {
                      return _$memo2(() => !!pricingStore())() && pricingStore().history.length > 0;
                    },
                    get children() {
                      var _el$26 = _$createElement2("text");
                      _$setProp2(_el$26, "selectable", false);
                      _$insert2(_el$26, () => t("priceChangesSummary", {
                        t: pricingStore().history[0].summary.total,
                        a: pricingStore().history[0].summary.added,
                        r: pricingStore().history[0].summary.removed,
                        l: pricingStore().history[0].summary.limitChanges
                      }));
                      _$effect2((_$p) => _$setProp2(_el$26, "fg", colors().warning, _$p));
                      return _el$26;
                    }
                  }), _$createComponent2(Show2, {
                    get when() {
                      return changedModels().size > 0;
                    },
                    get children() {
                      var _el$27 = _$createElement2("text");
                      _$setProp2(_el$27, "selectable", false);
                      _$insert2(_el$27, () => t("legendChanged"));
                      _$effect2((_$p) => _$setProp2(_el$27, "fg", colors().muted, _$p));
                      return _el$27;
                    }
                  }), _$createComponent2(Show2, {
                    get when() {
                      return _$memo2(() => !!(pricingStore() && pricingStore().history.length > 0))() && pricingStore().history[0].summary.total > 0;
                    },
                    get children() {
                      return [(() => {
                        var _el$28 = _$createElement2("text");
                        _$setProp2(_el$28, "selectable", false);
                        _$insert2(_el$28, () => `${t("changelogTitle")} (${new Date(pricingStore().history[0].fetchTime).toLocaleTimeString()})`);
                        _$effect2((_$p) => _$setProp2(_el$28, "fg", colors().muted, _$p));
                        return _el$28;
                      })(), _$memo2(() => pricingStore().history[0].changes.slice(0, 12).map((c) => {
                        const label = c.type === "added" ? t("typeAdded") : c.type === "removed" ? t("typeRemoved") : c.type === "pricing" ? t("typePricing") : t("typeLimits");
                        const fg = c.type === "added" ? colors().success : c.type === "removed" ? colors().error : c.type === "pricing" ? colors().primary : colors().warning;
                        return (() => {
                          var _el$30 = _$createElement2("text");
                          _$setProp2(_el$30, "fg", fg);
                          _$setProp2(_el$30, "selectable", false);
                          _$insert2(_el$30, () => `  ${label} ${abbreviateName(c.modelName, 20)}`);
                          return _el$30;
                        })();
                      }))];
                    }
                  })];
                }
              });
            },
            get children() {
              var _el$23 = _$createElement2("text");
              _$setProp2(_el$23, "selectable", false);
              _$insert2(_el$23, () => t("priceLoading"));
              _$effect2((_$p) => _$setProp2(_el$23, "fg", colors().muted, _$p));
              return _el$23;
            }
          })];
        }
      }), null);
      _$effect2((_p$) => {
        var _v$3 = colors().border, _v$4 = {
          fg: colors().muted
        }, _v$5 = {
          fg: colors().primary
        }, _v$6 = {
          fg: colors().muted
        };
        _v$3 !== _p$.e && (_p$.e = _$setProp2(_el$12, "borderColor", _v$3, _p$.e));
        _v$4 !== _p$.t && (_p$.t = _$setProp2(_el$14, "style", _v$4, _p$.t));
        _v$5 !== _p$.a && (_p$.a = _$setProp2(_el$15, "style", _v$5, _p$.a));
        _v$6 !== _p$.o && (_p$.o = _$setProp2(_el$20, "style", _v$6, _p$.o));
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      });
      return _el$12;
    }
  });
}

// src/ui/dialogs.tsx
import { insert as _$insert3 } from "@opentui/solid";
import { setProp as _$setProp3 } from "@opentui/solid";
import { createElement as _$createElement3 } from "@opentui/solid";
import { createComponent as _$createComponent3 } from "@opentui/solid";

// src/changelog.ts
function buildChangeLogOptions(history, limit, typeLabel, fieldLabel, emptyText) {
  const options = [];
  let seq = 0;
  for (const h of history.slice(0, limit)) {
    const d = new Date(h.fetchTime);
    const pad = (n) => String(n).padStart(2, "0");
    const time = `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    options.push({ title: `${time}  (${h.summary.total})`, value: `h${seq++}` });
    for (const c of h.changes) {
      const detail = (c.changes ?? []).slice(0, 3).map((x) => `${fieldLabel(x.field)} ${x.oldValue ?? "-"}\u2192${x.newValue ?? "-"}`).join("  ");
      options.push({ title: `  [${typeLabel(c.type)}] ${c.modelName}${detail ? "  " + detail : ""}`, value: `c${seq++}` });
    }
  }
  if (!options.length) options.push({ title: emptyText, value: "empty" });
  return options;
}

// src/ui/dialogs.tsx
function runConfigDialog(api, dialog) {
  dialog?.replace(() => _$createComponent3(api.ui.DialogPrompt, {
    get title() {
      return t("wsPromptTitle");
    },
    description: () => (() => {
      var _el$ = _$createElement3("text");
      _$setProp3(_el$, "selectable", false);
      _$insert3(_el$, () => t("wsPromptDesc"));
      return _el$;
    })(),
    get placeholder() {
      return t("wsPlaceholder");
    },
    onConfirm: (value) => {
      const wsId = value.trim();
      if (!wsId) {
        dialog?.clear();
        return;
      }
      saveConfig({
        workspace_id: wsId
      });
      dialog?.replace(() => _$createComponent3(api.ui.DialogPrompt, {
        get title() {
          return t("cookiePromptTitle");
        },
        description: () => (() => {
          var _el$2 = _$createElement3("text");
          _$setProp3(_el$2, "selectable", false);
          _$insert3(_el$2, () => t("cookiePromptDesc"));
          return _el$2;
        })(),
        get placeholder() {
          return t("cookiePlaceholder");
        },
        onConfirm: (val) => {
          const cookie = val.trim();
          if (!cookie) {
            dialog?.clear();
            return;
          }
          saveConfig({
            cookie
          });
          setConfigTick((v) => v + 1);
          toastTry(api, {
            variant: "success",
            message: t("configSaved")
          });
          dialog?.clear();
        },
        onCancel: () => dialog?.clear()
      }));
    },
    onCancel: () => dialog?.clear()
  }));
}
function runLangDialog(api, dialog) {
  dialog?.replace(() => _$createComponent3(api.ui.DialogSelect, {
    get title() {
      return t("langTitle");
    },
    get options() {
      return LANG_META.map((m) => ({
        title: `${m.label}${langCode() === m.code ? " \u2713" : ""}`,
        value: m.code
      }));
    },
    onSelect: (opt) => {
      const code = opt.value;
      setLangCode(code);
      kvTrySet(api, `${KV_PREFIX}.lang`, code);
      toastTry(api, {
        message: code === "zh" ? t("langSwitchedZh") : t("langSwitchedEn")
      });
      const cfg = loadConfig();
      if (!cfg.workspaceId || !cfg.authCookie) {
        runConfigDialog(api, dialog);
      } else {
        dialog?.clear();
      }
    },
    onCancel: () => dialog?.clear()
  }));
}
function runSettingsDialog(api, dialog) {
  let lastSelected;
  const renderSettingsDialog = (dialog2) => {
    const cfg = loadConfig();
    const options = [{
      title: `${t("settingsFocus")} (${cfg.focusModels.length} ${t("countUnit")})`,
      value: "focus-models"
    }, {
      title: `${t("settingsRefreshUsage")} (${Math.round(cfg.refreshIntervalMs / 1e3)}s)`,
      value: "refresh-usage"
    }, {
      title: `${t("settingsRefreshPricing")} (${Math.round(cfg.pricingIntervalMs / 1e3)}s)`,
      value: "refresh-pricing"
    }];
    dialog2?.replace(() => _$createComponent3(api.ui.DialogSelect, {
      get title() {
        return t("settingsTitle");
      },
      options,
      onSelect: (opt) => {
        const value = opt.value;
        if (value === "focus-models") {
          const renderFocusDialog = (dialog3) => {
            const cur = loadConfig().focusModels;
            const live = sharedPricing()?.models;
            const allModels = live && live.length > 0 ? live : loadPricingStore().current.models;
            const modelOptions = allModels.map((m) => ({
              title: `${cur.includes(m.id) ? "\u2611" : "\u2610"} ${m.name} (${m.pricing.input ?? "-"}/${m.pricing.output ?? "-"})`,
              value: m.id
            }));
            const focusOptions = [...modelOptions, {
              title: `${t("focusAllTitle", {
                n: cur.length
              })}`,
              value: "select-all"
            }, {
              title: t("focusNone"),
              value: "clear-all"
            }, {
              title: `${t("focusDone")} (${t("focusSelected", {
                n: cur.length
              })})`,
              value: "done"
            }];
            dialog3?.replace(() => _$createComponent3(api.ui.DialogSelect, {
              get title() {
                return t("settingsFocus");
              },
              options: focusOptions,
              current: lastSelected,
              onSelect: (opt2) => {
                const v2 = opt2.value;
                if (v2 === "done") {
                  dialog3?.clear();
                  renderSettingsDialog(dialog2);
                } else if (v2 === "select-all") {
                  const all = allModels.map((m) => m.id);
                  saveConfig({
                    focus_models: all
                  });
                  setConfigTick((v) => v + 1);
                  toastTry(api, {
                    variant: "success",
                    message: t("settingsSaved")
                  });
                  renderFocusDialog(dialog3);
                } else if (v2 === "clear-all") {
                  saveConfig({
                    focus_models: []
                  });
                  setConfigTick((v) => v + 1);
                  toastTry(api, {
                    variant: "success",
                    message: t("settingsSaved")
                  });
                  renderFocusDialog(dialog3);
                } else {
                  const next = cur.includes(v2) ? cur.filter((id) => id !== v2) : [...cur, v2];
                  saveConfig({
                    focus_models: next
                  });
                  setConfigTick((v) => v + 1);
                  lastSelected = v2;
                  renderFocusDialog(dialog3);
                }
              },
              onCancel: () => dialog3?.clear()
            }));
          };
          renderFocusDialog(dialog2);
        } else if (value === "refresh-usage") {
          dialog2?.replace(() => _$createComponent3(api.ui.DialogPrompt, {
            get title() {
              return t("settingsRefreshUsage");
            },
            description: () => (() => {
              var _el$3 = _$createElement3("text");
              _$setProp3(_el$3, "selectable", false);
              _$insert3(_el$3, () => t("refreshUsageHint"));
              return _el$3;
            })(),
            placeholder: "60",
            onConfirm: (val) => {
              const sec = Number(val.trim());
              if (!sec || sec <= 0) {
                dialog2?.clear();
                return;
              }
              saveConfig({
                refresh_interval_sec: sec
              });
              setConfigTick((v) => v + 1);
              toastTry(api, {
                variant: "success",
                message: t("settingsSaved")
              });
              renderSettingsDialog(dialog2);
            },
            onCancel: () => dialog2?.clear()
          }));
        } else if (value === "refresh-pricing") {
          dialog2?.replace(() => _$createComponent3(api.ui.DialogPrompt, {
            get title() {
              return t("settingsRefreshPricing");
            },
            description: () => (() => {
              var _el$4 = _$createElement3("text");
              _$setProp3(_el$4, "selectable", false);
              _$insert3(_el$4, () => t("refreshPricingHint"));
              return _el$4;
            })(),
            placeholder: "1800",
            onConfirm: (val) => {
              const sec = Number(val.trim());
              if (!sec || sec <= 0) {
                dialog2?.clear();
                return;
              }
              saveConfig({
                pricing_interval_sec: sec
              });
              setConfigTick((v) => v + 1);
              toastTry(api, {
                variant: "success",
                message: t("settingsSaved")
              });
              renderSettingsDialog(dialog2);
            },
            onCancel: () => dialog2?.clear()
          }));
        }
      },
      onCancel: () => dialog2?.clear()
    }));
  };
  renderSettingsDialog(dialog);
}
function runChangesDialog(api, dialog) {
  const store = loadPricingStore();
  const limit = loadConfig().historyLimit || 50;
  const fieldLabel = (f) => {
    const key = f.replace(/^(pricing|limits)\./, "");
    const map = {
      input: t("priceInput"),
      output: t("priceOutput"),
      cachedRead: t("priceCacheRead"),
      cachedWrite: t("priceCacheWrite"),
      fiveHour: t("priceReq5h"),
      weekly: t("priceReqWeek"),
      monthly: t("priceReqMonth"),
      usageLimit: t("priceUsage")
    };
    return map[key] ?? key;
  };
  const typeLabel = (type) => type === "added" ? t("typeAdded") : type === "removed" ? t("typeRemoved") : type === "pricing" ? t("typePricing") : t("typeLimits");
  const options = buildChangeLogOptions(store.history, limit, typeLabel, fieldLabel, t("priceChartEmpty"));
  dialog?.replace(() => _$createComponent3(api.ui.DialogSelect, {
    get title() {
      return t("changelogTitle");
    },
    options,
    onSelect: () => dialog?.clear(),
    onCancel: () => dialog?.clear()
  }));
}

// src/index.tsx
function createSidebarSlot(api) {
  return {
    order: 60,
    slots: {
      sidebar_content(ctx, _input) {
        return _$createComponent4(GoUsagePanel, {
          get theme() {
            return ctx.theme.current;
          },
          api
        });
      }
    }
  };
}
function createPricingSlot(api) {
  return {
    order: 61,
    slots: {
      sidebar_content(ctx, _input) {
        return _$createComponent4(PricePanel, {
          get theme() {
            return ctx.theme.current;
          },
          api
        });
      }
    }
  };
}
var tui = async (api) => {
  try {
    if (typeof api.slots?.register === "function") {
      api.slots.register(createSidebarSlot(api));
      api.slots.register(createPricingSlot(api));
    }
  } catch {
  }
  const savedLang = kvTryGet(api, `${KV_PREFIX}.lang`);
  if (savedLang === "zh" || savedLang === "en") setLangCode(savedLang);
  else setLangCode(detectLang());
  const onboarded = kvTryGet(api, `${KV_PREFIX}.onboarded`);
  if (!onboarded) {
    kvTrySet(api, `${KV_PREFIX}.onboarded`, "1");
    setTimeout(() => {
      try {
        api.command.trigger("go-usage.lang");
      } catch {
      }
    }, 1500);
  }
  try {
    api.command?.register(() => [{
      title: t("cmdTitle"),
      value: "go-usage.config",
      description: t("cmdDesc"),
      slash: {
        name: "go-config"
      },
      onSelect: (dialog) => runConfigDialog(api, dialog)
    }, {
      title: t("langCmdTitle"),
      value: "go-usage.lang",
      description: t("langCmdDesc"),
      slash: {
        name: "go-lang"
      },
      onSelect: (dialog) => runLangDialog(api, dialog)
    }, {
      title: t("settingsTitle"),
      value: "go-usage.settings",
      description: t("settingsDesc"),
      slash: {
        name: "go-settings"
      },
      onSelect: (dialog) => runSettingsDialog(api, dialog)
    }, {
      title: t("changesCmdTitle"),
      value: "go-usage.changes",
      description: t("changesCmdDesc"),
      slash: {
        name: "go-changes"
      },
      onSelect: (dialog) => runChangesDialog(api, dialog)
    }]);
  } catch {
  }
};
var mod = {
  id: "opencode-go-usage-tui",
  tui
};
var index_default = mod;
export {
  index_default as default
};
