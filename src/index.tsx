/** @jsxImportSource @opentui/solid */

import type {
  TuiPlugin,
  TuiPluginApi,
  TuiSlotContext,
  TuiSlotPlugin,
  TuiPluginModule,
  TuiThemeCurrent,
} from "@opencode-ai/plugin/tui"
import { createSignal, createEffect, onMount, onCleanup, Show } from "solid-js"
import type { JSX } from "@opentui/solid"
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto"
import { createT, detectLang, LANG_META } from "./i18n"
import type { LangCode } from "./i18n"

declare const process: { env: Record<string, string | undefined> } | undefined

const VERSION: string = __PLUGIN_VERSION__
const CHECK_INTERVAL = Number(process?.env?.OPENCODE_GO_CHECK_INTERVAL ?? 60000)
const WARN_THRESHOLD = Number(process?.env?.OPENCODE_GO_WARN_THRESHOLD ?? 0.8)
const CONFIG_DIR = process?.env?.OPENCODE_CONFIG_DIR
  || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "")
  || process?.env?.HOME + "/.config/opencode"
const CONFIG_FILE = join(CONFIG_DIR, "go-usage-config.json")
const COOKIE_ENC_FILE = join(CONFIG_DIR, "go-auth-cookie.enc")
const KEY_FILE = join(CONFIG_DIR, ".encryption-key")
const COOKIE_PLAIN_FILE = `${CONFIG_DIR}\\go-auth-cookie.txt`
const KV_PREFIX = "go-usage"

// ── AES-256-GCM 加密存储 ────────────────────────────────
// cookie 以密文存 go-auth-cookie.enc，密钥存 .encryption-key。
// 注意：Windows 无 Unix 权限位，mode 0o600 仅对 macOS/Linux 生效；
// Windows 上密钥与密文同目录，防护重点是"被动泄露"（备份/云同步/日志），
// 无法抵御能读取该目录的本地恶意程序。
function loadEncryptionKey(): Buffer {
  try {
    const hex = readFileSync(KEY_FILE, "utf8").trim()
    if (hex) return Buffer.from(hex, "hex")
  } catch { /* 无密钥则新建 */ }
  const key = randomBytes(32)
  mkdirSync(dirname(KEY_FILE), { recursive: true })
  writeFileSync(KEY_FILE, key.toString("hex"), { encoding: "utf8", mode: 0o600 })
  return key
}

function encryptText(text: string): string {
  const key = loadEncryptionKey()
  const iv = randomBytes(16)
  const cipher = createCipheriv("aes-256-gcm", key, iv)
  const data = cipher.update(text, "utf8", "hex") + cipher.final("hex")
  return JSON.stringify({ v: 1, iv: iv.toString("hex"), data, tag: cipher.getAuthTag().toString("hex") })
}

function decryptText(encJson: string): string {
  const { iv, data, tag } = JSON.parse(encJson)
  const key = loadEncryptionKey()
  const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "hex"))
  decipher.setAuthTag(Buffer.from(tag, "hex"))
  return decipher.update(data, "hex", "utf8") + decipher.final("utf8")
}

function readJsonFile<T>(file: string): T | null {
  try { return JSON.parse(readFileSync(file, "utf8")) as T } catch { return null }
}

interface ConfigFile { workspace_id?: string; cookie?: string; auth_cookie?: string; cookie_file?: string }

function loadConfig(): { workspaceId: string; authCookie: string } {
  const env = process?.env ?? {}
  const fileCfg = readJsonFile<ConfigFile>(CONFIG_FILE) ?? {}

  // 1. 环境变量优先
  if (env.OPENCODE_GO_AUTH_COOKIE) {
    return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: env.OPENCODE_GO_AUTH_COOKIE }
  }

  // 2. 加密存储
  try {
    if (existsSync(COOKIE_ENC_FILE)) {
      const cookie = decryptText(readFileSync(COOKIE_ENC_FILE, "utf8"))
      if (cookie) {
        return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: cookie }
      }
    }
  } catch { /* 密文损坏时回退到明文迁移 */ }

  // 3. 兼容旧明文（config.json 内嵌 cookie / auth_cookie / 独立 txt 文件）——自动迁移
  const legacyCookie = fileCfg.auth_cookie || fileCfg.cookie || (() => {
    try { return readFileSync(COOKIE_PLAIN_FILE, "utf8").trim() } catch { return "" }
  })()
  if (legacyCookie) {
    const enc = encryptText(legacyCookie)
    mkdirSync(CONFIG_DIR, { recursive: true })
    writeFileSync(COOKIE_ENC_FILE, enc, "utf8")
    // 清理旧明文
    const cleanCfg: ConfigFile = { ...fileCfg }
    delete cleanCfg.cookie
    delete cleanCfg.auth_cookie
    try { writeFileSync(CONFIG_FILE, JSON.stringify(cleanCfg, null, 2), "utf8") } catch { /* 忽略 */ }
    try { if (existsSync(COOKIE_PLAIN_FILE)) renameSync(COOKIE_PLAIN_FILE, COOKIE_PLAIN_FILE + ".bak") } catch { /* 忽略 */ }
    return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: legacyCookie }
  }

  return { workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: "" }
}

function saveConfig(patch: { workspace_id?: string; cookie?: string }): void {
  const fileCfg = readJsonFile<ConfigFile>(CONFIG_FILE) ?? {}
  if (patch.workspace_id !== undefined) fileCfg.workspace_id = patch.workspace_id
  if (patch.cookie !== undefined) {
    // cookie 改为加密存储，不再写明文到 config.json
    if (patch.cookie) {
      mkdirSync(CONFIG_DIR, { recursive: true })
      writeFileSync(COOKIE_ENC_FILE, encryptText(patch.cookie), "utf8")
      delete fileCfg.cookie
      delete fileCfg.auth_cookie
      // 清理可能存在的旧明文 txt
      try { if (existsSync(COOKIE_PLAIN_FILE)) renameSync(COOKIE_PLAIN_FILE, COOKIE_PLAIN_FILE + ".bak") } catch { /* 忽略 */ }
    } else {
      try { if (existsSync(COOKIE_ENC_FILE)) renameSync(COOKIE_ENC_FILE, COOKIE_ENC_FILE + ".bak") } catch { /* 忽略 */ }
    }
  }
  try {
    mkdirSync(dirname(CONFIG_FILE), { recursive: true })
    writeFileSync(CONFIG_FILE, JSON.stringify(fileCfg, null, 2), "utf8")
  } catch { /* 写入失败忽略 */ }
}

// 模块级共享信号：/go-config 保存配置后递增，面板监听它立即刷新
const [configTick, setConfigTick] = createSignal(0)

// 模块级共享语言信号：/go-lang 或首次引导切换后，面板和命令实时响应
const [langCode, setLangCode] = createSignal<LangCode>(detectLang())
const t = createT(() => langCode())

function kvTryGet(api: TuiPluginApi, key: string): string | undefined {
  try { return api.kv.get<string>(key) } catch { return undefined }
}
function kvTrySet(api: TuiPluginApi, key: string, val: unknown): void {
  try { api.kv.set(key, val) } catch { /* 忽略 */ }
}

interface Usage {
  rollingUsage: { usagePercent: number; resetInSec: number }
  weeklyUsage: { usagePercent: number; resetInSec: number }
  monthlyUsage: { usagePercent: number; resetInSec: number }
  error?: string
}

async function fetchUsage(workspaceId: string, authCookie: string): Promise<Usage | null> {
  if (!workspaceId || !authCookie) return { error: "not_configured" } as Usage
  try {
    const res = await fetch("https://opencode.ai/_server", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-server-id": "c7389bd0e731f80f49593e5ee53835475f4e28594dd6bd83eb229bab753498cd",
        "x-server-instance": "go-usage-tui",
        "cookie": `auth=${authCookie}`,
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      body: JSON.stringify({
        t: { t: 9, i: 0, l: 1, a: [{ t: 1, s: workspaceId }], o: 0 },
        f: 31,
        m: [],
      }),
    })
    if (!res.ok) {
      if (res.status === 302) return { error: "cookie_expired" } as Usage
      return null
    }
    const text = await res.text()
    if (text.includes("/auth/authorize") || text.includes("location")) {
      return { error: "cookie_expired" } as Usage
    }
    const extract = (key: string): { resetInSec: number; usagePercent: number } | null => {
      const m = text.match(new RegExp(`${key}:[^}]*?\\{status:"ok",resetInSec:(\\d+),usagePercent:(\\d+)\\}`))
      if (!m) return null
      return { resetInSec: Number(m[1]), usagePercent: Number(m[2]) }
    }
    const rollingUsage = extract("rollingUsage")
    const weeklyUsage = extract("weeklyUsage")
    const monthlyUsage = extract("monthlyUsage")
    if (!rollingUsage || !weeklyUsage || !monthlyUsage) return null
    return { rollingUsage, weeklyUsage, monthlyUsage }
  } catch {
    return null
  }
}

function formatReset(sec: number): string {
  if (sec <= 0) return t("resetDone")
  const d = Math.floor(sec / 86400)
  const h = Math.floor((sec % 86400) / 3600)
  const m = Math.floor((sec % 3600) / 60)
  if (d > 0) return t("dayHour", { d, h })
  if (h > 0) return t("hourMin", { h, m })
  return t("minute", { m })
}

function progressBar(percent: number, width: number): string {
  const clamped = Math.max(0, Math.min(100, percent))
  const filled = Math.round((clamped / 100) * width)
  const empty = Math.max(0, width - filled)
  return "\u2588".repeat(filled) + "\u2591".repeat(empty)
}

function visualWidth(s: string): number {
  let w = 0
  for (const c of s) {
    const code = c.codePointAt(0) ?? 0
    w += (code >= 0x1100 && code <= 0x115F) ||
         (code >= 0x2E80 && code <= 0xA4CF) ||
         (code >= 0xAC00 && code <= 0xD7A3) ||
         (code >= 0xF900 && code <= 0xFAFF) ||
         (code >= 0xFF01 && code <= 0xFF60) ||
         (code >= 0xFFE0 && code <= 0xFFE6) ? 2 : 1
  }
  return w
}

const FALLBACK = {
  primary: "#8B9DAF",
  text: "#C5C5BB",
  muted: "#7A7A72",
  success: "#9CAF8B",
  warning: "#C5B88D",
  error: "#B08A8A",
  border: "#6B6B63",
} as const

function hex(raw: any): string {
  if (typeof raw === "string" && raw.startsWith("#") && raw.length >= 7) return raw
  if (raw && typeof raw === "object" && typeof raw.r === "number") {
    const r = Math.round(raw.r * 255), g = Math.round(raw.g * 255), b = Math.round(raw.b * 255)
    return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("")
  }
  return ""
}

function GoUsagePanel(props: { theme: TuiThemeCurrent; api: TuiPluginApi }): JSX.Element {
  const [usage, setUsage] = createSignal<Usage | null>(null)
  const [open, setOpen] = createSignal(true)
  const [error, setError] = createSignal("")
  const [configured, setConfigured] = createSignal(true)
  const [lastUpdated, setLastUpdated] = createSignal("")
  const [panelWidth, setPanelWidth] = createSignal(24)
  let boxEl: any

  async function refresh() {
    const cfg = loadConfig()
    if (!cfg.workspaceId || !cfg.authCookie) {
      setConfigured(false)
      setUsage(null)
      setError("")
      return
    }
    setConfigured(true)
    const u = await fetchUsage(cfg.workspaceId, cfg.authCookie)
    if (u === null) { setError(t("queryFailed")); return }
    if (u.error === "cookie_expired") { setError(t("cookieExpired")); return }
    if (u.error === "not_configured") { setConfigured(false); return }
    setUsage(u)
    setLastUpdated(new Date().toLocaleTimeString())
    setError("")
  }

  onMount(() => {
    refresh()
    const timer = setInterval(refresh, CHECK_INTERVAL)
    // 监听配置变更（/go-config 保存后）立即刷新
    const stopWatch = createEffect(() => {
      void configTick()
      refresh()
    })
    onCleanup(() => { clearInterval(timer); stopWatch() })
  })

  const [pal, setPal] = createSignal<Record<string, string>>({ ...FALLBACK })
  createEffect(() => {
    const th = props.theme as any
    const p: Record<string, string> = { ...FALLBACK }
    for (const k of Object.keys(FALLBACK)) {
      const h = hex(th?.[k])
      if (h) p[k] = h
    }
    setPal(p)
  })
  const colors = () => pal()

  const barW = () => Math.max(4, Math.min(12, panelWidth() - 34))

  const colorFor = (percent: number) => {
    const c = colors()
    if (percent >= WARN_THRESHOLD * 100) return c.error
    if (percent >= 50) return c.warning
    return c.success
  }

  const renderRow = (label: string, u: { usagePercent: number; resetInSec: number }) => {
    const labelW = visualWidth(label)
    const pad = Math.max(0, 9 - labelW)
    return (
      <text>
        <span style={{ fg: colors().text }}>{label}</span>
        <span>{" ".repeat(pad + 1)}</span>
        <span style={{ fg: colorFor(u.usagePercent) }}>
          {progressBar(u.usagePercent, barW())}
        </span>
        <span>{" "}</span>
        <span style={{ fg: colorFor(u.usagePercent) }}>{u.usagePercent}%</span>
        <span style={{ fg: colors().muted }}> {formatReset(u.resetInSec)}</span>
      </text>
    )
  }

  const sep = () => "\u2500".repeat(Math.max(1, panelWidth() - 4))

  return (
    <box
      border
      borderColor={colors().border}
      paddingLeft={1}
      paddingRight={1}
      flexDirection="column"
      gap={0}
      ref={boxEl}
      onSizeChange={() => {
        const w = boxEl ? Math.max(20, boxEl.width ?? 24) : 24
        setPanelWidth(w)
      }}
    >
      <text onMouseUp={() => setOpen(o => !o)}>
        <span style={{ fg: colors().muted }}>{open() ? "\u25bc " : "\u25b6 "}</span>
        <span style={{ fg: colors().primary }}><b>{t("panelTitle")}</b></span>
        <span style={{ fg: colors().muted }}> v{VERSION}</span>
        <Show when={!open() && usage()}>
          <span style={{ fg: colorFor(usage()!.weeklyUsage.usagePercent) }}>
            {" ".repeat(2)}{t("weeklyShort")} {usage()!.weeklyUsage.usagePercent}%
          </span>
        </Show>
      </text>

      <Show when={open()}>
        <text fg={colors().muted}>{sep()}</text>

        <Show when={!configured()}>
          <text fg={colors().warning}>{t("notConfigured")}</text>
          <text fg={colors().muted}>{t("notConfiguredHint")}</text>
        </Show>

        <Show when={configured() && error()} fallback={
          <Show when={configured() && usage()} fallback={
            <Show when={configured()}><text fg={colors().muted}>{t("loading")}</text></Show>
          }>
            {renderRow(t("rowRolling"), usage()!.rollingUsage)}
            {renderRow(t("rowWeekly"), usage()!.weeklyUsage)}
            {renderRow(t("rowMonthly"), usage()!.monthlyUsage)}
            <text>
              <span style={{ fg: colors().muted }}>{t("updatedAt")} </span>
              <span style={{ fg: colors().muted }}>{lastUpdated()}</span>
            </text>
          </Show>
        }>
          <text fg={colors().error}>{error()}</text>
          <text fg={colors().muted}>{t("reconfigureHint")}</text>
        </Show>
      </Show>
    </box>
  )
}

function createSidebarSlot(api: TuiPluginApi): TuiSlotPlugin {
  return {
    order: 60,
    slots: {
      sidebar_content(ctx: TuiSlotContext, _input: { session_id: string }): JSX.Element {
        return <GoUsagePanel theme={ctx.theme.current} api={api} />
      },
    },
  }
}

function runConfigDialog(api: TuiPluginApi, dialog: any): void {
  dialog?.replace(() => (
    <api.ui.DialogPrompt
      title={t("wsPromptTitle")}
      description={() => (
        <text>{t("wsPromptDesc")}</text>
      )}
      placeholder={t("wsPlaceholder")}
      onConfirm={(value) => {
        const wsId = value.trim()
        if (!wsId) { dialog?.clear(); return }
        saveConfig({ workspace_id: wsId })
        dialog?.replace(() => (
          <api.ui.DialogPrompt
            title={t("cookiePromptTitle")}
            description={() => (
              <text>{t("cookiePromptDesc")}</text>
            )}
            placeholder={t("cookiePlaceholder")}
            onConfirm={(val) => {
              const cookie = val.trim()
              if (!cookie) { dialog?.clear(); return }
              saveConfig({ cookie })
              setConfigTick((v) => v + 1)
              api.ui.toast({ variant: "success", message: t("configSaved") })
              dialog?.clear()
            }}
            onCancel={() => dialog?.clear()}
          />
        ))
      }}
      onCancel={() => dialog?.clear()}
    />
  ))
}

function runLangDialog(api: TuiPluginApi, dialog: any): void {
  dialog?.replace(() => (
    <api.ui.DialogSelect
      title={t("langTitle")}
      options={LANG_META.map((m) => ({
        title: `${m.label}${langCode() === m.code ? " \u2713" : ""}`,
        value: m.code,
      }))}
      onSelect={(opt) => {
        const code = opt.value as LangCode
        setLangCode(code)
        kvTrySet(api, `${KV_PREFIX}.lang`, code)
        api.ui.toast({ message: code === "zh" ? t("langSwitchedZh") : t("langSwitchedEn") })
        // 语言选择后：若无配置则继续引导配置账号
        const cfg = loadConfig()
        if (!cfg.workspaceId || !cfg.authCookie) {
          runConfigDialog(api, dialog)
        } else {
          dialog?.clear()
        }
      }}
      onCancel={() => dialog?.clear()}
    />
  ))
}

const tui: TuiPlugin = async (api: TuiPluginApi) => {
  api.slots.register(createSidebarSlot(api))

  // 恢复已保存的语言；若无则按系统检测
  const savedLang = kvTryGet(api, `${KV_PREFIX}.lang`) as LangCode | undefined
  if (savedLang === "zh" || savedLang === "en") setLangCode(savedLang)
  else setLangCode(detectLang())

  // 首次启动引导：已引导过则跳过（用 kv 标记）
  const onboarded = kvTryGet(api, `${KV_PREFIX}.onboarded`)
  if (!onboarded) {
    kvTrySet(api, `${KV_PREFIX}.onboarded`, "1")
    setTimeout(() => {
      // 通过 trigger 触发语言选择命令，命令 onSelect 会拿到 dialog 栈并弹窗
      try { api.command.trigger("go-usage.lang") } catch { /* 命令未就绪时忽略 */ }
    }, 1500)
  }

  api.command?.register(() => [
    {
      title: t("cmdTitle"),
      value: "go-usage.config",
      description: t("cmdDesc"),
      slash: { name: "go-config" },
      onSelect: (dialog) => runConfigDialog(api, dialog),
    },
    {
      title: t("langCmdTitle"),
      value: "go-usage.lang",
      description: t("langCmdDesc"),
      slash: { name: "go-lang" },
      onSelect: (dialog) => runLangDialog(api, dialog),
    },
  ])
}

const mod: TuiPluginModule & { id: string } = {
  id: "opencode-go-usage-tui",
  tui,
}

export default mod