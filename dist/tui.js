// src/index.tsx
import { createComponent as _$createComponent } from "@opentui/solid";
import { use as _$use } from "@opentui/solid";
import { createTextNode as _$createTextNode } from "@opentui/solid";
import { insertNode as _$insertNode } from "@opentui/solid";
import { memo as _$memo } from "@opentui/solid";
import { effect as _$effect } from "@opentui/solid";
import { insert as _$insert } from "@opentui/solid";
import { setProp as _$setProp } from "@opentui/solid";
import { createElement as _$createElement } from "@opentui/solid";
import { createSignal, createEffect, onMount, onCleanup, Show } from "solid-js";
import { readFileSync as readFileSync2, writeFileSync as writeFileSync2, mkdirSync as mkdirSync2, renameSync, existsSync as existsSync2 } from "node:fs";
import { join as join2, dirname as dirname2 } from "node:path";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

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
  settingsTitle: "Go \u7528\u91CF\u8BBE\u7F6E",
  settingsDesc: "\u5173\u6CE8\u6A21\u578B\u3001\u5237\u65B0\u95F4\u9694\u8BBE\u7F6E",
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
  settingsTitle: "Go Usage Settings",
  settingsDesc: "Focused models, refresh interval settings",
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

// src/pricing.ts
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
var DOCS_URL = "https://opencode.ai/docs/go";
var PRICING_DIR = process?.env?.OPENCODE_CONFIG_DIR || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "") || process?.env?.HOME + "/.config/opencode";
var PRICING_FILE = join(PRICING_DIR, "go-pricing-data.json");
function cleanText(html) {
  return html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&#x27;|&#39;/g, "'").trim();
}
function parsePrice(str) {
  const s = (str || "").replace(/[$\s]/g, "");
  if (!s || s === "-" || s === "null" || s === "\u2014" || s === "\u2013") return null;
  const num = parseFloat(s.replace(/,/g, ""));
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
async function fetchPricing() {
  const res = await fetch(DOCS_URL, {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      "accept": "text/html"
    },
    signal: AbortSignal.timeout(15e3)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const tables = extractTables(html);
  if (tables.length < 4) throw new Error("Required tables not found");
  const priceTable = tables[1];
  const limitTable = tables[0];
  const endpointTable = tables[2];
  const retentionTable = tables[3];
  const priceRows = extractRows(priceTable);
  const limitRows = extractRows(limitTable);
  const endpointRows = extractRows(endpointTable);
  const retentionRows = extractRows(retentionTable);
  const limitMap = /* @__PURE__ */ new Map();
  for (const row of limitRows.slice(1)) {
    if (row.length >= 4) limitMap.set(normalizeName(row[0]), row);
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
  for (const row of priceRows.slice(1)) {
    if (row.length < 5) continue;
    const rawName = row[0];
    const m = rawName.match(/^(.*?)\s*[（(]\s*([^（()]*?)\s*[)）]\s*$/);
    const baseName = m ? m[1].trim() : rawName.trim();
    const variant = m ? m[2].trim() : "";
    const key = normalizeName(baseName);
    if (!priceGroupMap.has(key)) priceGroupMap.set(key, []);
    priceGroupMap.get(key).push({ baseName, variant, row });
  }
  const modelMap = /* @__PURE__ */ new Map();
  for (const row of limitRows.slice(1)) {
    if (row.length < 4) continue;
    const name = row[0];
    const key = normalizeName(name);
    const id = generateId(name);
    const group = priceGroupMap.get(key);
    const endpointRow = endpointMap.get(key);
    const retentionRow = retentionMap.get(key);
    const variants = (group ?? []).map((g) => ({
      label: g.variant || "default",
      pricing: {
        input: parsePrice(g.row[1]),
        output: parsePrice(g.row[2]),
        cachedRead: parsePrice(g.row[3]),
        cachedWrite: g.row.length > 4 ? parsePrice(g.row[4]) : null
      }
    }));
    const allInputs = variants.map((v) => v.pricing.input).filter((v) => v !== null);
    const allOutputs = variants.map((v) => v.pricing.output).filter((v) => v !== null);
    const allReads = variants.map((v) => v.pricing.cachedRead).filter((v) => v !== null);
    const allWrites = variants.map((v) => v.pricing.cachedWrite).filter((v) => v !== null);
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
        fiveHour: parseCount(row[1]),
        weekly: parseCount(row[2]),
        monthly: parseCount(row[3])
      },
      usageLimit: group && group[0].row.length > 5 ? parsePrice(group[0].row[5]) : null,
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
  return { fetchTime: (/* @__PURE__ */ new Date()).toISOString(), models };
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
    const data = JSON.parse(readFileSync(PRICING_FILE, "utf8"));
    if (data && Array.isArray(data.current?.models)) return data;
  } catch {
  }
  return { lastFetch: "", current: { fetchTime: "", models: [] }, previous: null, history: [] };
}
function savePricingStore(store) {
  try {
    mkdirSync(dirname(PRICING_FILE), { recursive: true });
    writeFileSync(PRICING_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
  }
}
function updatePricingStore(newData) {
  const store = loadPricingStore();
  const compare = comparePricing(store.current.models.length > 0 ? store.current : null, newData);
  const prev = store.current;
  const newStore = {
    lastFetch: newData.fetchTime,
    current: newData,
    previous: prev.models.length > 0 ? prev : null,
    history: [
      { fetchTime: newData.fetchTime, changes: compare.changes, summary: compare.summary },
      ...store.history
    ].slice(0, 10)
  };
  savePricingStore(newStore);
  return newStore;
}

// src/index.tsx
var VERSION = "1.3.6";
var CHECK_INTERVAL = Number(process?.env?.OPENCODE_GO_CHECK_INTERVAL ?? 6e4);
var WARN_THRESHOLD = Number(process?.env?.OPENCODE_GO_WARN_THRESHOLD ?? 0.8);
var CONFIG_DIR = process?.env?.OPENCODE_CONFIG_DIR || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "") || process?.env?.HOME + "/.config/opencode";
var CONFIG_FILE = join2(CONFIG_DIR, "go-usage-config.json");
var COOKIE_ENC_FILE = join2(CONFIG_DIR, "go-auth-cookie.enc");
var KEY_FILE = join2(CONFIG_DIR, ".encryption-key");
var COOKIE_PLAIN_FILE = `${CONFIG_DIR}\\go-auth-cookie.txt`;
var KV_PREFIX = "go-usage";
function loadEncryptionKey() {
  try {
    const hex2 = readFileSync2(KEY_FILE, "utf8").trim();
    if (hex2) return Buffer.from(hex2, "hex");
  } catch {
  }
  const key = randomBytes(32);
  mkdirSync2(dirname2(KEY_FILE), {
    recursive: true
  });
  writeFileSync2(KEY_FILE, key.toString("hex"), {
    encoding: "utf8",
    mode: 384
  });
  return key;
}
function encryptText(text) {
  const key = loadEncryptionKey();
  const iv = randomBytes(16);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = cipher.update(text, "utf8", "hex") + cipher.final("hex");
  return JSON.stringify({
    v: 1,
    iv: iv.toString("hex"),
    data,
    tag: cipher.getAuthTag().toString("hex")
  });
}
function decryptText(encJson) {
  const {
    iv,
    data,
    tag
  } = JSON.parse(encJson);
  const key = loadEncryptionKey();
  const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "hex"));
  decipher.setAuthTag(Buffer.from(tag, "hex"));
  return decipher.update(data, "hex", "utf8") + decipher.final("utf8");
}
function readJsonFile(file) {
  try {
    return JSON.parse(readFileSync2(file, "utf8"));
  } catch {
    return null;
  }
}
function loadConfig() {
  const env = process?.env ?? {};
  const fileCfg = readJsonFile(CONFIG_FILE) ?? {};
  if (env.OPENCODE_GO_AUTH_COOKIE) {
    return {
      workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "",
      authCookie: env.OPENCODE_GO_AUTH_COOKIE,
      usagePanel: fileCfg.ui?.usage_panel ?? true,
      pricePanel: fileCfg.ui?.price_panel ?? true,
      focusModels: fileCfg.focus_models ?? [],
      refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3)) * 1e3,
      pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3 * 30)) * 1e3
    };
  }
  try {
    if (existsSync2(COOKIE_ENC_FILE)) {
      const cookie = decryptText(readFileSync2(COOKIE_ENC_FILE, "utf8"));
      if (cookie) {
        return {
          workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "",
          authCookie: cookie,
          usagePanel: fileCfg.ui?.usage_panel ?? true,
          pricePanel: fileCfg.ui?.price_panel ?? true,
          focusModels: fileCfg.focus_models ?? [],
          refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3)) * 1e3,
          pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3 * 30)) * 1e3
        };
      }
    }
  } catch {
  }
  const legacyCookie = fileCfg.auth_cookie || fileCfg.cookie || (() => {
    try {
      return readFileSync2(COOKIE_PLAIN_FILE, "utf8").trim();
    } catch {
      return "";
    }
  })();
  if (legacyCookie) {
    const enc = encryptText(legacyCookie);
    mkdirSync2(CONFIG_DIR, {
      recursive: true
    });
    writeFileSync2(COOKIE_ENC_FILE, enc, "utf8");
    const cleanCfg = {
      ...fileCfg
    };
    delete cleanCfg.cookie;
    delete cleanCfg.auth_cookie;
    try {
      writeFileSync2(CONFIG_FILE, JSON.stringify(cleanCfg, null, 2), "utf8");
    } catch {
    }
    try {
      if (existsSync2(COOKIE_PLAIN_FILE)) renameSync(COOKIE_PLAIN_FILE, COOKIE_PLAIN_FILE + ".bak");
    } catch {
    }
    return {
      workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "",
      authCookie: legacyCookie,
      usagePanel: fileCfg.ui?.usage_panel ?? true,
      pricePanel: fileCfg.ui?.price_panel ?? true,
      focusModels: fileCfg.focus_models ?? [],
      refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3)) * 1e3,
      pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3 * 30)) * 1e3
    };
  }
  return {
    workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "",
    authCookie: "",
    usagePanel: fileCfg.ui?.usage_panel ?? true,
    pricePanel: fileCfg.ui?.price_panel ?? true,
    focusModels: fileCfg.focus_models ?? [],
    refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3)) * 1e3,
    pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round(CHECK_INTERVAL / 1e3 * 30)) * 1e3
  };
}
function saveConfig(patch) {
  const fileCfg = readJsonFile(CONFIG_FILE) ?? {};
  if (patch.workspace_id !== void 0) fileCfg.workspace_id = patch.workspace_id;
  if (patch.cookie !== void 0) {
    if (patch.cookie) {
      mkdirSync2(CONFIG_DIR, {
        recursive: true
      });
      writeFileSync2(COOKIE_ENC_FILE, encryptText(patch.cookie), "utf8");
      delete fileCfg.cookie;
      delete fileCfg.auth_cookie;
      try {
        if (existsSync2(COOKIE_PLAIN_FILE)) renameSync(COOKIE_PLAIN_FILE, COOKIE_PLAIN_FILE + ".bak");
      } catch {
      }
    } else {
      try {
        if (existsSync2(COOKIE_ENC_FILE)) renameSync(COOKIE_ENC_FILE, COOKIE_ENC_FILE + ".bak");
      } catch {
      }
    }
  }
  if (patch.ui !== void 0) {
    fileCfg.ui = {
      ...fileCfg.ui ?? {},
      ...patch.ui
    };
  }
  if (patch.focus_models !== void 0) fileCfg.focus_models = patch.focus_models;
  if (patch.refresh_interval_sec !== void 0) fileCfg.refresh_interval_sec = patch.refresh_interval_sec;
  if (patch.pricing_interval_sec !== void 0) fileCfg.pricing_interval_sec = patch.pricing_interval_sec;
  try {
    mkdirSync2(dirname2(CONFIG_FILE), {
      recursive: true
    });
    writeFileSync2(CONFIG_FILE, JSON.stringify(fileCfg, null, 2), "utf8");
  } catch {
  }
}
var [configTick, setConfigTick] = createSignal(0);
var [langCode, setLangCode] = createSignal(detectLang());
var t = createT(() => langCode());
var [sharedPricing, setSharedPricing] = createSignal(null);
var pricingPollStarted = false;
var pricingBootTimer = null;
var pricingPollTimer = null;
var pricingPollOwner = null;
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
var REQUEST_TIMEOUT = 1e4;
async function fetchUsage(workspaceId, authCookie, signal) {
  if (!workspaceId || !authCookie) return {
    error: "not_configured"
  };
  try {
    const res = await fetch("https://opencode.ai/_server", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-server-id": "c7389bd0e731f80f49593e5ee53835475f4e28594dd6bd83eb229bab753498cd",
        "x-server-instance": "go-usage-tui",
        "cookie": `auth=${authCookie}`,
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      },
      body: JSON.stringify({
        t: {
          t: 9,
          i: 0,
          l: 1,
          a: [{
            t: 1,
            s: workspaceId
          }],
          o: 0
        },
        f: 31,
        m: []
      }),
      signal
    });
    const text = await res.text();
    if (!res.ok) {
      if (res.status === 302) return {
        error: "cookie_expired"
      };
      return null;
    }
    if (text.includes("/auth/authorize") || text.includes("location")) {
      return {
        error: "cookie_expired"
      };
    }
    const extract = (key) => {
      const m = text.match(new RegExp(`${key}:[^}]*?\\{status:"[^"]*",resetInSec:(\\d+),usagePercent:([\\d.]+)`));
      if (!m) return null;
      return {
        resetInSec: Number(m[1]),
        usagePercent: Number(m[2])
      };
    };
    const rollingUsage = extract("rollingUsage");
    const weeklyUsage = extract("weeklyUsage");
    const monthlyUsage = extract("monthlyUsage");
    if (!rollingUsage || !weeklyUsage || !monthlyUsage) return null;
    return {
      rollingUsage,
      weeklyUsage,
      monthlyUsage
    };
  } catch {
    return null;
  }
}
var USAGE_DETAILS_ID = "ba154d05c4028a885b8c753f9def7e45d87eb982e65fa8b14254cbe636168914";
async function fetchUsageBreakdown(workspaceId, authCookie, range, signal) {
  if (!workspaceId || !authCookie) return null;
  const args = {
    t: {
      t: 9,
      i: 0,
      l: 2,
      a: [{
        t: 1,
        s: workspaceId
      }, {
        t: 1,
        s: range
      }],
      o: 0
    },
    f: 31,
    m: []
  };
  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), 8e3);
  const sig = signal ?? ctrl.signal;
  try {
    const res = await fetch("https://opencode.ai/_server", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-server-id": USAGE_DETAILS_ID,
        "x-server-instance": "go-usage-tui",
        "cookie": `auth=${authCookie}`,
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      },
      body: JSON.stringify(args),
      signal: sig
    });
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
    if (!usageM || !limitM || !pctM || rows.length === 0) return null;
    return {
      usage: Number(usageM[1]),
      limit: Number(limitM[1]),
      usagePercent: Number(pctM[1]),
      rows
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
function formatReset(sec) {
  if (sec <= 0) return t("resetDone");
  const d = Math.floor(sec / 86400);
  const h = Math.floor(sec % 86400 / 3600);
  const m = Math.floor(sec % 3600 / 60);
  if (d > 0) return t("dayHour", {
    d,
    h
  });
  if (h > 0) return t("hourMin", {
    h,
    m
  });
  return t("minute", {
    m
  });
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
var SIDEBAR_MIN_COLS = 90;
var [termCols, setTermCols] = createSignal(typeof process !== "undefined" && process.stdout?.columns || 100);
try {
  ;
  process.stdout.on("resize", () => {
    const c = process.stdout?.columns | 0;
    if (c > 0) setTermCols(c);
  });
} catch {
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
function GoUsagePanel(props) {
  const [usage, setUsage] = createSignal(null);
  const [open, setOpen] = createSignal(true);
  const [error, setError] = createSignal("");
  const [configured, setConfigured] = createSignal(true);
  const [lastUpdated, setLastUpdated] = createSignal("");
  const [panelWidth, setPanelWidth] = createSignal(24);
  const [cfg, setCfg] = createSignal(loadConfig());
  const [detailRanges, setDetailRanges] = createSignal(/* @__PURE__ */ new Set());
  const [modelUsage, setModelUsage] = createSignal({});
  createEffect(() => {
    void configTick();
    setCfg(loadConfig());
  });
  let boxEl;
  let abortController = null;
  let timeoutId = null;
  let isRefreshing = false;
  let resizeTimeout = null;
  function cleanupPendingRequest() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    if (abortController) {
      abortController.abort();
      abortController = null;
    }
  }
  async function refresh() {
    if (isRefreshing) return;
    const cfg2 = loadConfig();
    if (!cfg2.workspaceId || !cfg2.authCookie) {
      setConfigured(false);
      setUsage(null);
      setError("");
      return;
    }
    setConfigured(true);
    cleanupPendingRequest();
    abortController = new AbortController();
    const signal = abortController.signal;
    timeoutId = setTimeout(() => abortController?.abort(), REQUEST_TIMEOUT);
    isRefreshing = true;
    try {
      const u = await fetchUsage(cfg2.workspaceId, cfg2.authCookie, signal);
      if (signal.aborted) return;
      if (u === null) {
        setError(t("queryFailed"));
        return;
      }
      if (u.error === "cookie_expired") {
        setError(t("cookieExpired"));
        return;
      }
      if (u.error === "not_configured") {
        setConfigured(false);
        return;
      }
      setUsage(u);
      setLastUpdated((/* @__PURE__ */ new Date()).toLocaleTimeString());
      setError("");
      detailRanges().forEach((r) => refreshModelUsage(r));
    } catch {
      setError(t("queryFailed"));
    } finally {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      isRefreshing = false;
    }
  }
  onMount(() => {
    refresh();
    const timer = setInterval(refresh, loadConfig().refreshIntervalMs);
    timer.unref?.();
    createEffect(() => {
      void configTick();
      refresh();
    });
    onCleanup(() => {
      clearInterval(timer);
      cleanupPendingRequest();
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
        resizeTimeout = null;
      }
    });
  });
  const [pal, setPal] = createSignal({
    ...FALLBACK
  });
  createEffect(() => {
    const th = props.theme;
    const p = {
      ...FALLBACK
    };
    for (const k of Object.keys(FALLBACK)) {
      const h = hex(th?.[k]);
      if (h) p[k] = h;
    }
    setPal(p);
  });
  const colors = () => pal();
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
    const data = await fetchUsageBreakdown(cfg2.workspaceId, cfg2.authCookie, range);
    setModelUsage((prev) => ({
      ...prev,
      [range]: data
    }));
  }
  function toggleDetail(range) {
    setDetailRanges((prev) => {
      const next = new Set(prev);
      if (next.has(range)) next.delete(range);
      else next.add(range);
      return next;
    });
    if (modelUsage()[range] === void 0 || modelUsage()[range] === null) refreshModelUsage(range);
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
    try {
      const avail = Math.max(12, panelWidth() - 4);
      const pctW = Math.max(visualWidth(t("usageColPct")), ...st.rows.map((r) => visualWidth(fmtPct(r.contributionPercent))));
      const nameW = Math.max(4, avail - pctW - 1);
      const labelW = Math.max(visualWidth(t("usageColCost")), visualWidth(t("usageColQuota")));
      const lines = [(() => {
        var _el$3 = _$createElement("text");
        _$setProp(_el$3, "selectable", false);
        _$insert(_el$3, () => padEnd(t("usageColModel"), nameW) + " " + padStart(t("usageColPct"), pctW));
        _$effect((_$p) => _$setProp(_el$3, "fg", colors().muted, _$p));
        return _el$3;
      })()];
      for (const r of st.rows) {
        const pct = fmtPct(r.contributionPercent);
        const cost = fmtUsd(r.cost, 4);
        const quota = fmtUsd(r.multiplier > 0 ? st.limit / r.multiplier : 0);
        lines.push((() => {
          var _el$4 = _$createElement("text");
          _$setProp(_el$4, "selectable", false);
          _$insert(_el$4, () => padEnd(abbrevName(r.name, nameW), nameW) + " " + padStart(pct, pctW));
          _$effect((_$p) => _$setProp(_el$4, "fg", colors().text, _$p));
          return _el$4;
        })(), (() => {
          var _el$5 = _$createElement("text");
          _$setProp(_el$5, "selectable", false);
          _$insert(_el$5, () => "  " + padEnd(t("usageColCost"), labelW) + "  " + cost);
          _$effect((_$p) => _$setProp(_el$5, "fg", colors().muted, _$p));
          return _el$5;
        })(), (() => {
          var _el$6 = _$createElement("text");
          _$setProp(_el$6, "selectable", false);
          _$insert(_el$6, () => "  " + padEnd(t("usageColQuota"), labelW) + "  " + quota);
          _$effect((_$p) => _$setProp(_el$6, "fg", colors().muted, _$p));
          return _el$6;
        })());
      }
      return lines;
    } catch (e) {
      return [(() => {
        var _el$7 = _$createElement("text");
        _$setProp(_el$7, "selectable", false);
        _$insert(_el$7, () => `${t("queryFailed")} ${e}`);
        _$effect((_$p) => _$setProp(_el$7, "fg", colors().error, _$p));
        return _el$7;
      })()];
    }
  };
  const renderUsageBlock = (range, label, u) => {
    const isOpen = detailRanges().has(range);
    return [renderRow(label, u), (() => {
      var _el$8 = _$createElement("text"), _el$9 = _$createElement("span"), _el$0 = _$createElement("span");
      _$insertNode(_el$8, _el$9);
      _$insertNode(_el$8, _el$0);
      _$setProp(_el$8, "selectable", false);
      _$setProp(_el$8, "onMouseUp", (e) => {
        e.preventDefault();
        toggleDetail(range);
      });
      _$insert(_el$9, () => isOpen ? t("hideDetails") : t("showDetails"));
      _$insertNode(_el$0, _$createTextNode(` `));
      _$effect((_p$) => {
        var _v$ = {
          fg: colors().muted
        }, _v$2 = {
          fg: colors().muted
        };
        _v$ !== _p$.e && (_p$.e = _$setProp(_el$9, "style", _v$, _p$.e));
        _v$2 !== _p$.t && (_p$.t = _$setProp(_el$0, "style", _v$2, _p$.t));
        return _p$;
      }, {
        e: void 0,
        t: void 0
      });
      return _el$8;
    })(), ...isOpen ? renderModelUsageTable(range) : []];
  };
  const renderRow = (label, u) => {
    const labelW = visualWidth(label);
    const pad = Math.max(0, 9 - labelW);
    return (() => {
      var _el$10 = _$createElement("text"), _el$11 = _$createElement("span"), _el$12 = _$createElement("span"), _el$13 = _$createElement("span"), _el$14 = _$createElement("span"), _el$16 = _$createElement("span"), _el$17 = _$createTextNode(`%`), _el$18 = _$createElement("span"), _el$19 = _$createTextNode(` `);
      _$insertNode(_el$10, _el$11);
      _$insertNode(_el$10, _el$12);
      _$insertNode(_el$10, _el$13);
      _$insertNode(_el$10, _el$14);
      _$insertNode(_el$10, _el$16);
      _$insertNode(_el$10, _el$18);
      _$setProp(_el$10, "selectable", false);
      _$insert(_el$11, label);
      _$insert(_el$12, () => " ".repeat(pad + 1));
      _$insert(_el$13, () => progressBar(u.usagePercent, barW()));
      _$insertNode(_el$14, _$createTextNode(` `));
      _$insertNode(_el$16, _el$17);
      _$insert(_el$16, () => u.usagePercent, _el$17);
      _$insertNode(_el$18, _el$19);
      _$insert(_el$18, () => formatReset(u.resetInSec), null);
      _$effect((_p$) => {
        var _v$3 = {
          fg: colors().text
        }, _v$4 = {
          fg: colorFor(u.usagePercent)
        }, _v$5 = {
          fg: colorFor(u.usagePercent)
        }, _v$6 = {
          fg: colors().muted
        };
        _v$3 !== _p$.e && (_p$.e = _$setProp(_el$11, "style", _v$3, _p$.e));
        _v$4 !== _p$.t && (_p$.t = _$setProp(_el$13, "style", _v$4, _p$.t));
        _v$5 !== _p$.a && (_p$.a = _$setProp(_el$16, "style", _v$5, _p$.a));
        _v$6 !== _p$.o && (_p$.o = _$setProp(_el$18, "style", _v$6, _p$.o));
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      });
      return _el$10;
    })();
  };
  const sep = () => "\u2500".repeat(Math.max(1, panelWidth() - 4));
  return _$createComponent(Show, {
    get when() {
      return termCols() >= SIDEBAR_MIN_COLS;
    },
    get children() {
      var _el$20 = _$createElement("box"), _el$21 = _$createElement("text"), _el$22 = _$createElement("span"), _el$23 = _$createElement("span"), _el$24 = _$createElement("b"), _el$25 = _$createElement("span"), _el$26 = _$createTextNode(` v`);
      _$insertNode(_el$20, _el$21);
      var _ref$ = boxEl;
      typeof _ref$ === "function" ? _$use(_ref$, _el$20) : boxEl = _el$20;
      _$setProp(_el$20, "border", true);
      _$setProp(_el$20, "paddingLeft", 1);
      _$setProp(_el$20, "paddingRight", 1);
      _$setProp(_el$20, "flexDirection", "column");
      _$setProp(_el$20, "gap", 0);
      _$setProp(_el$20, "onSizeChange", () => {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          if (!boxEl) return;
          const w = Math.max(20, boxEl.width ?? 24);
          if (w !== panelWidth()) setPanelWidth(w);
        }, 100);
      });
      _$insertNode(_el$21, _el$22);
      _$insertNode(_el$21, _el$23);
      _$insertNode(_el$21, _el$25);
      _$setProp(_el$21, "selectable", false);
      _$setProp(_el$21, "onMouseUp", (e) => {
        e.preventDefault();
        setOpen((o) => !o);
      });
      _$insert(_el$22, () => open() ? "\u25BC " : "\u25B6 ");
      _$insertNode(_el$23, _el$24);
      _$insert(_el$24, () => t("panelTitle"));
      _$insertNode(_el$25, _el$26);
      _$insert(_el$25, VERSION, null);
      _$insert(_el$21, _$createComponent(Show, {
        get when() {
          return _$memo(() => !!!open())() && usage();
        },
        get children() {
          var _el$27 = _$createElement("span"), _el$28 = _$createTextNode(`  `), _el$29 = _$createTextNode(` `), _el$30 = _$createTextNode(`%`);
          _$insertNode(_el$27, _el$28);
          _$insertNode(_el$27, _el$29);
          _$insertNode(_el$27, _el$30);
          _$insert(_el$27, () => t("weeklyShort"), _el$29);
          _$insert(_el$27, () => usage().weeklyUsage.usagePercent, _el$30);
          _$effect((_$p) => _$setProp(_el$27, "style", {
            fg: colorFor(usage().weeklyUsage.usagePercent)
          }, _$p));
          return _el$27;
        }
      }), null);
      _$insert(_el$20, _$createComponent(Show, {
        get when() {
          return open();
        },
        get children() {
          return [(() => {
            var _el$31 = _$createElement("text");
            _$setProp(_el$31, "selectable", false);
            _$insert(_el$31, sep);
            _$effect((_$p) => _$setProp(_el$31, "fg", colors().muted, _$p));
            return _el$31;
          })(), _$createComponent(Show, {
            get when() {
              return !configured();
            },
            get children() {
              return [(() => {
                var _el$32 = _$createElement("text");
                _$setProp(_el$32, "selectable", false);
                _$insert(_el$32, () => t("notConfigured"));
                _$effect((_$p) => _$setProp(_el$32, "fg", colors().warning, _$p));
                return _el$32;
              })(), (() => {
                var _el$33 = _$createElement("text");
                _$setProp(_el$33, "selectable", false);
                _$insert(_el$33, () => t("notConfiguredHint"));
                _$effect((_$p) => _$setProp(_el$33, "fg", colors().muted, _$p));
                return _el$33;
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
                      var _el$40 = _$createElement("text");
                      _$setProp(_el$40, "selectable", false);
                      _$insert(_el$40, () => t("loading"));
                      _$effect((_$p) => _$setProp(_el$40, "fg", colors().muted, _$p));
                      return _el$40;
                    }
                  });
                },
                get children() {
                  return [_$memo(() => renderUsageBlock("rolling", t("rowRolling"), usage().rollingUsage)), _$memo(() => renderUsageBlock("weekly", t("rowWeekly"), usage().weeklyUsage)), _$memo(() => renderUsageBlock("monthly", t("rowMonthly"), usage().monthlyUsage)), (() => {
                    var _el$36 = _$createElement("text"), _el$37 = _$createElement("span"), _el$38 = _$createTextNode(` `), _el$39 = _$createElement("span");
                    _$insertNode(_el$36, _el$37);
                    _$insertNode(_el$36, _el$39);
                    _$setProp(_el$36, "selectable", false);
                    _$insertNode(_el$37, _el$38);
                    _$insert(_el$37, () => t("updatedAt"), _el$38);
                    _$insert(_el$39, lastUpdated);
                    _$effect((_p$) => {
                      var _v$1 = {
                        fg: colors().muted
                      }, _v$10 = {
                        fg: colors().muted
                      };
                      _v$1 !== _p$.e && (_p$.e = _$setProp(_el$37, "style", _v$1, _p$.e));
                      _v$10 !== _p$.t && (_p$.t = _$setProp(_el$39, "style", _v$10, _p$.t));
                      return _p$;
                    }, {
                      e: void 0,
                      t: void 0
                    });
                    return _el$36;
                  })()];
                }
              });
            },
            get children() {
              return [(() => {
                var _el$34 = _$createElement("text");
                _$setProp(_el$34, "selectable", false);
                _$insert(_el$34, error);
                _$effect((_$p) => _$setProp(_el$34, "fg", colors().error, _$p));
                return _el$34;
              })(), (() => {
                var _el$35 = _$createElement("text");
                _$setProp(_el$35, "selectable", false);
                _$insert(_el$35, () => t("reconfigureHint"));
                _$effect((_$p) => _$setProp(_el$35, "fg", colors().muted, _$p));
                return _el$35;
              })()];
            }
          })];
        }
      }), null);
      _$effect((_p$) => {
        var _v$7 = colors().border, _v$8 = {
          fg: colors().muted
        }, _v$9 = {
          fg: colors().primary
        }, _v$0 = {
          fg: colors().muted
        };
        _v$7 !== _p$.e && (_p$.e = _$setProp(_el$20, "borderColor", _v$7, _p$.e));
        _v$8 !== _p$.t && (_p$.t = _$setProp(_el$22, "style", _v$8, _p$.t));
        _v$9 !== _p$.a && (_p$.a = _$setProp(_el$23, "style", _v$9, _p$.a));
        _v$0 !== _p$.o && (_p$.o = _$setProp(_el$25, "style", _v$0, _p$.o));
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      });
      return _el$20;
    }
  });
}
function PricePanel(props) {
  const [open, setOpen] = createSignal(true);
  const [pricingStore, setPricingStore] = createSignal(null);
  const [priceError, setPriceError] = createSignal("");
  const [priceLoading, setPriceLoading] = createSignal(false);
  const [panelWidth, setPanelWidth] = createSignal(24);
  const [renderTick, setRenderTick] = createSignal(0);
  const [listReady, setListReady] = createSignal(false);
  createEffect(() => {
    const p = sharedPricing();
    if (p && p.models.length > 0) {
      const id = setTimeout(() => setListReady(true), 150);
      onCleanup(() => clearTimeout(id));
    } else {
      setListReady(false);
    }
  });
  createEffect(() => {
    if (!(listReady() && sharedPricing())) return;
    const t1 = setTimeout(() => setRenderTick((v) => v + 1), 250);
    const t2 = setTimeout(() => setRenderTick((v) => v + 1), 600);
    const t3 = setTimeout(() => setRenderTick((v) => v + 1), 1e3);
    onCleanup(() => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    });
  });
  const [changedModels, setChangedModels] = createSignal(/* @__PURE__ */ new Map());
  const [expandedId, setExpandedId] = createSignal(null);
  const [cfg, setCfg] = createSignal(loadConfig());
  createEffect(() => {
    void configTick();
    setCfg(loadConfig());
  });
  let boxEl;
  let priceController = null;
  let widthSyncTimer = null;
  let resizeTimeout = null;
  onMount(() => {
    let tries = 0;
    const syncWidth = () => {
      tries++;
      if (boxEl && typeof boxEl.width === "number" && boxEl.width > 0) {
        setPanelWidth(Math.max(20, boxEl.width));
        setRenderTick((v) => v + 1);
        widthSyncTimer = setTimeout(() => setRenderTick((v) => v + 1), 150);
        return;
      }
      if (tries < 50) widthSyncTimer = setTimeout(syncWidth, 80);
    };
    widthSyncTimer = setTimeout(syncWidth, 30);
    const pollOwnerToken = {};
    if (!pricingPollStarted) {
      pricingPollStarted = true;
      pricingPollOwner = pollOwnerToken;
      pricingBootTimer = setTimeout(() => {
        const store = loadPricingStore();
        if (store.current.models.length > 0) {
          setSharedPricing(store.current);
          setPricingStore(store);
        }
        refreshPricing();
        pricingPollTimer = setInterval(() => refreshPricing(), loadConfig().pricingIntervalMs);
        pricingPollTimer.unref?.();
      }, 2e3);
    }
    onCleanup(() => {
      if (widthSyncTimer) clearTimeout(widthSyncTimer);
      if (pricingPollOwner === pollOwnerToken) {
        if (pricingBootTimer) {
          clearTimeout(pricingBootTimer);
          pricingBootTimer = null;
        }
        if (pricingPollTimer) {
          clearInterval(pricingPollTimer);
          pricingPollTimer = null;
        }
        pricingPollOwner = null;
        pricingPollStarted = false;
      }
    });
  });
  async function refreshPricing() {
    if (priceLoading()) return;
    setPriceLoading(true);
    setPriceError("");
    priceController?.abort();
    priceController = new AbortController();
    try {
      const data = await fetchPricing();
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
          props.api.toast({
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
    } catch {
      setPriceError(t("priceError"));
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
    const outer = boxEl && typeof boxEl.width === "number" && boxEl.width > 0 ? boxEl.width : panelWidth();
    const gauge = Math.max(10, outer - 4);
    const used = visualWidth(label) + visualWidth(value);
    const gap = Math.max(1, gauge - used);
    return label + " ".repeat(gap) + value;
  }
  function renderLimitRow(m) {
    const cats = changedModels().get(m.id);
    const expanded = expandedId() === m.id;
    const name = abbreviateName(m.name, 18);
    const req = m.usageLimit != null ? `$${m.usageLimit}` : "\u2014";
    const fg = cats?.has("added") ? colors().success : cats?.has("pricing") ? colors().primary : cats?.has("limits") ? colors().warning : colors().text;
    const ind = expanded ? " \u25BE" : " \u25B8";
    const row = (() => {
      var _el$41 = _$createElement("text");
      _$setProp(_el$41, "fg", fg);
      _$setProp(_el$41, "selectable", false);
      _$setProp(_el$41, "onMouseUp", (e) => {
        e.preventDefault();
        setExpandedId(expanded ? null : m.id);
      });
      _$insert(_el$41, () => justify(name, req + ind));
      return _el$41;
    })();
    if (!expanded) return row;
    return [row, _$memo(() => renderPriceDetail(m))];
  }
  function renderPriceDetail(m) {
    const prev = pricingStore()?.previous?.models.find((x) => x.id === m.id);
    const prevVariants = prev?.variants;
    const arrow = (cur, old) => {
      if (old == null || cur == null || old === cur) return "";
      return cur > old ? " \u2191" : " \u2193";
    };
    const fmt = (cur, old) => cur == null ? "-" : `$${cur} /MTok${arrow(cur, old)}`;
    const pad13 = (s) => visualPadEnd(s, 13);
    const lines = [];
    const tiers = m.variants;
    const hasTiers = tiers.length > 1;
    if (hasTiers) {
      tiers.forEach((v, ti) => {
        const isLastTier = ti === tiers.length - 1;
        lines.push((() => {
          var _el$42 = _$createElement("text");
          _$setProp(_el$42, "selectable", false);
          _$insert(_el$42, () => `  \u251C ${t("priceTier")}: ${v.label}`);
          _$effect((_$p) => _$setProp(_el$42, "fg", colors().muted, _$p));
          return _el$42;
        })());
        const inner = isLastTier ? " " : "\u2502";
        const prevV = prevVariants?.find((p) => p.label === v.label) ?? prevVariants?.[ti];
        const fields = [[t("priceInput"), fmt(v.pricing.input, prevV?.pricing.input)], [t("priceOutput"), fmt(v.pricing.output, prevV?.pricing.output)], [t("priceCacheRead"), fmt(v.pricing.cachedRead, prevV?.pricing.cachedRead)], [t("priceCacheWrite"), fmt(v.pricing.cachedWrite, prevV?.pricing.cachedWrite)]];
        for (const [fl, fv] of fields) {
          lines.push((() => {
            var _el$43 = _$createElement("text");
            _$setProp(_el$43, "selectable", false);
            _$insert(_el$43, () => pad13(`  ${inner} ${fl}:`) + fv);
            _$effect((_$p) => _$setProp(_el$43, "fg", colors().muted, _$p));
            return _el$43;
          })());
        }
      });
    } else {
      const v = tiers[0];
      const fields = [[t("priceInput"), fmt(v.pricing.input, prev?.pricing.input)], [t("priceOutput"), fmt(v.pricing.output, prev?.pricing.output)], [t("priceCacheRead"), fmt(v.pricing.cachedRead, prev?.pricing.cachedRead)], [t("priceCacheWrite"), fmt(v.pricing.cachedWrite, prev?.pricing.cachedWrite)]];
      for (const [fl, fv] of fields) {
        lines.push((() => {
          var _el$44 = _$createElement("text");
          _$setProp(_el$44, "selectable", false);
          _$insert(_el$44, () => pad13(`  \u251C ${fl}:`) + fv);
          _$effect((_$p) => _$setProp(_el$44, "fg", colors().muted, _$p));
          return _el$44;
        })());
      }
    }
    const fmtFull = (n) => n > 0 ? n.toLocaleString("en-US") : "\u2014";
    const limitFields = [[t("priceReq5h"), fmtFull(m.limits.fiveHour)], [t("priceReqWeek"), fmtFull(m.limits.weekly)], [t("priceReqMonth"), fmtFull(m.limits.monthly)]];
    for (const [fl, fv] of limitFields) {
      lines.push((() => {
        var _el$45 = _$createElement("text");
        _$setProp(_el$45, "selectable", false);
        _$insert(_el$45, () => pad13(`  \u251C ${fl}:`) + fv);
        _$effect((_$p) => _$setProp(_el$45, "fg", colors().muted, _$p));
        return _el$45;
      })());
    }
    const meta = [[t("priceSdk"), m.sdk || "-"], [t("priceRetention"), m.retention || "-"], [t("priceTraining"), m.training || "-"]];
    meta.forEach(([ml, mv], i) => {
      const conn = i < meta.length - 1 ? "\u251C" : "\u2514";
      lines.push((() => {
        var _el$46 = _$createElement("text");
        _$setProp(_el$46, "selectable", false);
        _$insert(_el$46, () => pad13(`  ${conn} ${ml}:`) + mv);
        _$effect((_$p) => _$setProp(_el$46, "fg", colors().muted, _$p));
        return _el$46;
      })());
    });
    return lines;
  }
  const [pal, setPal] = createSignal({
    ...FALLBACK
  });
  createEffect(() => {
    const th = props.theme;
    const p = {
      ...FALLBACK
    };
    for (const k of Object.keys(FALLBACK)) {
      const h = hex(th?.[k]);
      if (h) p[k] = h;
    }
    setPal(p);
  });
  const colors = () => pal();
  const sep = () => {
    void renderTick();
    const outer = boxEl && typeof boxEl.width === "number" && boxEl.width > 0 ? boxEl.width : panelWidth();
    return "\u2500".repeat(Math.max(1, outer - 4));
  };
  return _$createComponent(Show, {
    get when() {
      return termCols() >= SIDEBAR_MIN_COLS;
    },
    get children() {
      var _el$47 = _$createElement("box"), _el$48 = _$createElement("text"), _el$49 = _$createElement("span"), _el$50 = _$createElement("span"), _el$51 = _$createElement("b"), _el$55 = _$createElement("span");
      _$insertNode(_el$47, _el$48);
      var _ref$2 = boxEl;
      typeof _ref$2 === "function" ? _$use(_ref$2, _el$47) : boxEl = _el$47;
      _$setProp(_el$47, "border", true);
      _$setProp(_el$47, "paddingLeft", 1);
      _$setProp(_el$47, "paddingRight", 1);
      _$setProp(_el$47, "flexDirection", "column");
      _$setProp(_el$47, "gap", 0);
      _$setProp(_el$47, "onSizeChange", () => {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          if (!boxEl) return;
          const w = Math.max(20, boxEl.width ?? 24);
          if (w !== panelWidth()) {
            setPanelWidth(w);
            setRenderTick((v) => v + 1);
          }
        }, 100);
      });
      _$insertNode(_el$48, _el$49);
      _$insertNode(_el$48, _el$50);
      _$insertNode(_el$48, _el$55);
      _$setProp(_el$48, "selectable", false);
      _$setProp(_el$48, "onMouseUp", () => setOpen((o) => !o));
      _$insert(_el$49, () => open() ? "\u25BC " : "\u25B6 ");
      _$insertNode(_el$50, _el$51);
      _$insert(_el$51, () => t("priceTitle"));
      _$insert(_el$48, _$createComponent(Show, {
        get when() {
          return sharedPricing();
        },
        get children() {
          var _el$52 = _$createElement("span"), _el$53 = _$createTextNode(` (`), _el$54 = _$createTextNode(`)`);
          _$insertNode(_el$52, _el$53);
          _$insertNode(_el$52, _el$54);
          _$insert(_el$52, () => sharedPricing().models.length, _el$54);
          _$effect((_$p) => _$setProp(_el$52, "style", {
            fg: colors().muted
          }, _$p));
          return _el$52;
        }
      }), _el$55);
      _$insert(_el$55, () => sep().slice(visualWidth((open() ? "\u25BC " : "\u25B6 ") + t("priceTitle") + (sharedPricing() ? ` (${sharedPricing().models.length})` : ""))));
      _$insert(_el$47, _$createComponent(Show, {
        get when() {
          return open();
        },
        get children() {
          return [(() => {
            var _el$56 = _$createElement("text");
            _$setProp(_el$56, "selectable", false);
            _$insert(_el$56, () => justify(t("priceModelCol"), t("priceReqs")));
            _$effect((_$p) => _$setProp(_el$56, "fg", colors().muted, _$p));
            return _el$56;
          })(), (() => {
            var _el$57 = _$createElement("text");
            _$setProp(_el$57, "selectable", false);
            _$insert(_el$57, sep);
            _$effect((_$p) => _$setProp(_el$57, "fg", colors().muted, _$p));
            return _el$57;
          })(), _$createComponent(Show, {
            get when() {
              return priceLoading() || !sharedPricing();
            },
            get fallback() {
              return _$createComponent(Show, {
                get when() {
                  return sharedPricing();
                },
                get fallback() {
                  return (() => {
                    var _el$64 = _$createElement("text");
                    _$setProp(_el$64, "selectable", false);
                    _$insert(_el$64, () => t("priceLoading"));
                    _$effect((_$p) => _$setProp(_el$64, "fg", colors().muted, _$p));
                    return _el$64;
                  })();
                },
                get children() {
                  return [_$memo(() => _$memo(() => !!listReady())() ? sharedPricing().models.filter((m) => {
                    return cfg().focusModels.length === 0 || cfg().focusModels.includes(m.id);
                  }).map((m) => renderLimitRow(m)) : null), (() => {
                    var _el$59 = _$createElement("text");
                    _$setProp(_el$59, "selectable", false);
                    _$insert(_el$59, () => justify(t("priceUpdated"), new Date(sharedPricing().fetchTime).toLocaleTimeString()));
                    _$effect((_$p) => _$setProp(_el$59, "fg", colors().muted, _$p));
                    return _el$59;
                  })(), _$createComponent(Show, {
                    get when() {
                      return _$memo(() => !!pricingStore())() && pricingStore().history.length > 0;
                    },
                    get children() {
                      var _el$60 = _$createElement("text");
                      _$setProp(_el$60, "selectable", false);
                      _$insert(_el$60, () => t("priceChangesSummary", {
                        t: pricingStore().history[0].summary.total,
                        a: pricingStore().history[0].summary.added,
                        r: pricingStore().history[0].summary.removed,
                        l: pricingStore().history[0].summary.limitChanges
                      }));
                      _$effect((_$p) => _$setProp(_el$60, "fg", colors().warning, _$p));
                      return _el$60;
                    }
                  }), _$createComponent(Show, {
                    get when() {
                      return changedModels().size > 0;
                    },
                    get children() {
                      var _el$61 = _$createElement("text");
                      _$insertNode(_el$61, _$createTextNode(`\u7EFF=\u65B0\u589E \u84DD=\u4EF7\u683C \u6A59=\u9650\u989D\xB7\u70B9\u51FB\u5C55\u5F00`));
                      _$setProp(_el$61, "selectable", false);
                      _$effect((_$p) => _$setProp(_el$61, "fg", colors().muted, _$p));
                      return _el$61;
                    }
                  }), _$createComponent(Show, {
                    get when() {
                      return _$memo(() => !!(pricingStore() && pricingStore().history.length > 0))() && pricingStore().history[0].summary.total > 0;
                    },
                    get children() {
                      return [(() => {
                        var _el$63 = _$createElement("text");
                        _$setProp(_el$63, "selectable", false);
                        _$insert(_el$63, () => `${t("changelogTitle")} (${new Date(pricingStore().history[0].fetchTime).toLocaleTimeString()})`);
                        _$effect((_$p) => _$setProp(_el$63, "fg", colors().muted, _$p));
                        return _el$63;
                      })(), _$memo(() => pricingStore().history[0].changes.slice(0, 12).map((c) => {
                        const label = c.type === "added" ? t("typeAdded") : c.type === "removed" ? t("typeRemoved") : c.type === "pricing" ? t("typePricing") : t("typeLimits");
                        const fg = c.type === "added" ? colors().success : c.type === "removed" ? colors().error : c.type === "pricing" ? colors().primary : colors().warning;
                        return (() => {
                          var _el$65 = _$createElement("text");
                          _$setProp(_el$65, "fg", fg);
                          _$setProp(_el$65, "selectable", false);
                          _$insert(_el$65, () => `  ${label} ${abbreviateName(c.modelName, 20)}`);
                          return _el$65;
                        })();
                      }))];
                    }
                  })];
                }
              });
            },
            get children() {
              var _el$58 = _$createElement("text");
              _$setProp(_el$58, "selectable", false);
              _$insert(_el$58, () => t("priceLoading"));
              _$effect((_$p) => _$setProp(_el$58, "fg", colors().muted, _$p));
              return _el$58;
            }
          })];
        }
      }), null);
      _$effect((_p$) => {
        var _v$11 = colors().border, _v$12 = {
          fg: colors().muted
        }, _v$13 = {
          fg: colors().primary
        }, _v$14 = {
          fg: colors().muted
        };
        _v$11 !== _p$.e && (_p$.e = _$setProp(_el$47, "borderColor", _v$11, _p$.e));
        _v$12 !== _p$.t && (_p$.t = _$setProp(_el$49, "style", _v$12, _p$.t));
        _v$13 !== _p$.a && (_p$.a = _$setProp(_el$50, "style", _v$13, _p$.a));
        _v$14 !== _p$.o && (_p$.o = _$setProp(_el$55, "style", _v$14, _p$.o));
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      });
      return _el$47;
    }
  });
}
function createSidebarSlot(api) {
  return {
    order: 60,
    slots: {
      sidebar_content(ctx, _input) {
        return _$createComponent(GoUsagePanel, {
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
        return _$createComponent(PricePanel, {
          get theme() {
            return ctx.theme.current;
          },
          api
        });
      }
    }
  };
}
function runConfigDialog(api, dialog) {
  dialog?.replace(() => _$createComponent(api.ui.DialogPrompt, {
    get title() {
      return t("wsPromptTitle");
    },
    description: () => (() => {
      var _el$66 = _$createElement("text");
      _$setProp(_el$66, "selectable", false);
      _$insert(_el$66, () => t("wsPromptDesc"));
      return _el$66;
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
      dialog?.replace(() => _$createComponent(api.ui.DialogPrompt, {
        get title() {
          return t("cookiePromptTitle");
        },
        description: () => (() => {
          var _el$67 = _$createElement("text");
          _$setProp(_el$67, "selectable", false);
          _$insert(_el$67, () => t("cookiePromptDesc"));
          return _el$67;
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
          api.ui.toast({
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
  dialog?.replace(() => _$createComponent(api.ui.DialogSelect, {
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
      api.ui.toast({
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
      title: `${t("settingsFocus")} (${cfg.focusModels.length} \u4E2A)`,
      value: "focus-models"
    }, {
      title: `${t("settingsRefreshUsage")} (${Math.round(cfg.refreshIntervalMs / 1e3)}s)`,
      value: "refresh-usage"
    }, {
      title: `${t("settingsRefreshPricing")} (${Math.round(cfg.pricingIntervalMs / 1e3)}s)`,
      value: "refresh-pricing"
    }];
    dialog2?.replace(() => _$createComponent(api.ui.DialogSelect, {
      get title() {
        return t("settingsTitle");
      },
      options,
      onSelect: (opt) => {
        const value = opt.value;
        if (value === "focus-models") {
          const renderFocusDialog = (dialog3) => {
            const cur = loadConfig().focusModels;
            const allModels = sharedPricing()?.models ?? [];
            const modelOptions = allModels.map((m) => ({
              title: `${cur.includes(m.id) ? "\u2611" : "\u2610"} ${m.name} (${m.pricing.input ?? "-"}/${m.pricing.output ?? "-"})`,
              value: m.id
            }));
            const focusOptions = [...modelOptions, {
              title: `${t("focusAll")} (${cur.length} \u4E2A\u5DF2\u9009)`,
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
            dialog3?.replace(() => _$createComponent(api.ui.DialogSelect, {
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
                  api.ui.toast({
                    variant: "success",
                    message: t("settingsSaved")
                  });
                  renderFocusDialog(dialog3);
                } else if (v2 === "clear-all") {
                  saveConfig({
                    focus_models: []
                  });
                  setConfigTick((v) => v + 1);
                  api.ui.toast({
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
          dialog2?.replace(() => _$createComponent(api.ui.DialogPrompt, {
            get title() {
              return t("settingsRefreshUsage");
            },
            description: () => (() => {
              var _el$68 = _$createElement("text");
              _$insertNode(_el$68, _$createTextNode(`\u8F93\u5165\u79D2\u6570\uFF08\u9ED8\u8BA4 60\uFF09`));
              _$setProp(_el$68, "selectable", false);
              return _el$68;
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
              api.ui.toast({
                variant: "success",
                message: t("settingsSaved")
              });
              renderSettingsDialog(dialog2);
            },
            onCancel: () => dialog2?.clear()
          }));
        } else if (value === "refresh-pricing") {
          dialog2?.replace(() => _$createComponent(api.ui.DialogPrompt, {
            get title() {
              return t("settingsRefreshPricing");
            },
            description: () => (() => {
              var _el$70 = _$createElement("text");
              _$insertNode(_el$70, _$createTextNode(`\u8F93\u5165\u79D2\u6570\uFF08\u9ED8\u8BA4 1800\uFF09`));
              _$setProp(_el$70, "selectable", false);
              return _el$70;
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
              api.ui.toast({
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
var tui = async (api) => {
  api.slots.register(createSidebarSlot(api));
  api.slots.register(createPricingSlot(api));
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
  }]);
};
var mod = {
  id: "opencode-go-usage-tui",
  tui
};
var index_default = mod;
export {
  index_default as default
};
