export type LangCode = "zh" | "en"

const ZH_T = {
  panelTitle: "Go 用量",
  rowRolling: "5小时用量",
  rowWeekly: "每周用量",
  rowMonthly: "每月用量",
  weeklyShort: "周",
  updatedAt: "最近更新",
  notConfigured: "未配置账号",
  notConfiguredHint: "输入 /go-config 设置",
  loading: "加载中...",
  queryFailed: "查询失败",
  cookieExpired: "cookie 已过期",
  reconfigureHint: "输入 /go-config 重新配置",
  resetDone: "已重置",
  dayHour: "{d}天{h}小时",
  hourMin: "{h}小时{m}分钟",
  minute: "{m}分钟",
  cmdTitle: "Go Usage: Configure",
  cmdDesc: "设置 OpenCode Go workspace ID 和 auth cookie",
  wsPromptTitle: "输入 workspace_id",
  wsPromptDesc: "在 opencode.ai 控制台 URL 中获取（wrk_ 开头）",
  wsPlaceholder: "wrk_xxxxxxxxxxxx",
  cookiePromptTitle: "输入 auth cookie",
  cookiePromptDesc: "登录 opencode.ai 后，浏览器 F12 → Application → Cookies → opencode.ai → 复制 auth 的值",
  cookiePlaceholder: "Fe26.2*...",
  configSaved: "Go 用量配置已保存",
  langTitle: "显示语言",
  langCmdTitle: "Go Usage: Language",
  langCmdDesc: "切换显示语言 | Switch display language",
  langSwitchedZh: "已切换为中文",
  langSwitchedEn: "Switched to English",
  onboardLangTitle: "Welcome to Go Usage / 欢迎使用 Go 用量",
  onboardLangDesc: "Choose display language / 选择显示语言",
  onboardConfigTitle: "Welcome to Go Usage / 欢迎使用 Go 用量",
  onboardConfigDesc: "First-time setup / 首次使用需配置账号",
  setupCanceled: "已取消配置，输入 /go-config 可重新设置",
} as const

export type Translation = { [K in keyof typeof ZH_T]: string }

const EN_T: Translation = {
  panelTitle: "Go Usage",
  rowRolling: "5h usage",
  rowWeekly: "Weekly",
  rowMonthly: "Monthly",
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
  cookiePromptDesc: "After logging into opencode.ai, press F12 → Application → Cookies → opencode.ai → copy the auth value",
  cookiePlaceholder: "Fe26.2*...",
  configSaved: "Go usage config saved",
  langTitle: "Display language",
  langCmdTitle: "Go Usage: Language",
  langCmdDesc: "切换显示语言 | Switch display language",
  langSwitchedZh: "已切换为中文",
  langSwitchedEn: "Switched to English",
  onboardLangTitle: "Welcome to Go Usage / 欢迎使用 Go 用量",
  onboardLangDesc: "Choose display language / 选择显示语言",
  onboardConfigTitle: "Welcome to Go Usage / 欢迎使用 Go 用量",
  onboardConfigDesc: "First-time setup / 首次使用需配置账号",
  setupCanceled: "Setup canceled, run /go-config to reconfigure",
}

export const LANGS: Record<LangCode, Translation> = { zh: ZH_T, en: EN_T }

export const LANG_META: { code: LangCode; label: string }[] = [
  { code: "zh", label: "中文" },
  { code: "en", label: "English" },
]

export function applyParams(tpl: string, params?: Record<string, string | number>): string {
  if (!params) return tpl
  return tpl.replace(/\{(\w+)\}/g, (m, k: string) =>
    k in params ? String(params[k]) : m,
  )
}

export function createT(getCode: () => LangCode) {
  return (key: keyof Translation, params?: Record<string, string | number>): string =>
    applyParams(LANGS[getCode()][key], params)
}

export function detectLang(): LangCode {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase()
    if (loc.startsWith("zh")) return "zh"
    return "en"
  } catch {
    return "en"
  }
}