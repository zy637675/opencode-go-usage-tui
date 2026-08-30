import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto"

declare const process: { env: Record<string, string | undefined> } | undefined

export const CHECK_INTERVAL = Number(process?.env?.OPENCODE_GO_CHECK_INTERVAL ?? 60000)
export const WARN_THRESHOLD = Number(process?.env?.OPENCODE_GO_WARN_THRESHOLD ?? 0.8)
const CONFIG_DIR = process?.env?.OPENCODE_CONFIG_DIR
  || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "")
  || process?.env?.HOME + "/.config/opencode"
const CONFIG_FILE = join(CONFIG_DIR, "go-usage-config.json")
const COOKIE_ENC_FILE = join(CONFIG_DIR, "go-auth-cookie.enc")
const KEY_FILE = join(CONFIG_DIR, ".encryption-key")
const COOKIE_PLAIN_FILE = `${CONFIG_DIR}\\go-auth-cookie.txt`
export const KV_PREFIX = "go-usage"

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

interface ConfigFile { workspace_id?: string; cookie?: string; auth_cookie?: string; cookie_file?: string; ui?: { usage_panel?: boolean; price_panel?: boolean }; focus_models?: string[]; refresh_interval_sec?: number; pricing_interval_sec?: number }

export interface LoadedConfig { workspaceId: string; authCookie: string; usagePanel: boolean; pricePanel: boolean; focusModels: string[]; refreshIntervalMs: number; pricingIntervalMs: number }

export function loadConfig(): LoadedConfig {
  const env = process?.env ?? {}
  const fileCfg = readJsonFile<ConfigFile>(CONFIG_FILE) ?? {}

  // 1. 环境变量优先
  if (env.OPENCODE_GO_AUTH_COOKIE) {
    return {
      workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: env.OPENCODE_GO_AUTH_COOKIE,
      usagePanel: fileCfg.ui?.usage_panel ?? true, pricePanel: fileCfg.ui?.price_panel ?? true,
      focusModels: fileCfg.focus_models ?? [], refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1000)) * 1000,
      pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round((CHECK_INTERVAL / 1000) * 30)) * 1000,
    }
  }

  // 2. 加密存储
  try {
    if (existsSync(COOKIE_ENC_FILE)) {
      const cookie = decryptText(readFileSync(COOKIE_ENC_FILE, "utf8"))
      if (cookie) {
        return {
          workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: cookie,
          usagePanel: fileCfg.ui?.usage_panel ?? true, pricePanel: fileCfg.ui?.price_panel ?? true,
          focusModels: fileCfg.focus_models ?? [], refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1000)) * 1000,
          pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round((CHECK_INTERVAL / 1000) * 30)) * 1000,
        }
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
    return {
      workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: legacyCookie,
      usagePanel: fileCfg.ui?.usage_panel ?? true, pricePanel: fileCfg.ui?.price_panel ?? true,
      focusModels: fileCfg.focus_models ?? [], refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1000)) * 1000,
      pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round((CHECK_INTERVAL / 1000) * 30)) * 1000,
    }
  }

  return {
    workspaceId: env.OPENCODE_GO_WORKSPACE_ID || fileCfg.workspace_id || "", authCookie: "",
    usagePanel: fileCfg.ui?.usage_panel ?? true, pricePanel: fileCfg.ui?.price_panel ?? true,
    focusModels: fileCfg.focus_models ?? [], refreshIntervalMs: (fileCfg.refresh_interval_sec ?? Math.round(CHECK_INTERVAL / 1000)) * 1000,
    pricingIntervalMs: (fileCfg.pricing_interval_sec ?? Math.round((CHECK_INTERVAL / 1000) * 30)) * 1000,
  }
}

export function saveConfig(patch: { workspace_id?: string; cookie?: string; ui?: { usage_panel?: boolean; price_panel?: boolean }; focus_models?: string[]; refresh_interval_sec?: number; pricing_interval_sec?: number }): void {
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
  if (patch.ui !== undefined) {
    fileCfg.ui = { ...(fileCfg.ui ?? {}), ...patch.ui }
  }
  if (patch.focus_models !== undefined) fileCfg.focus_models = patch.focus_models
  if (patch.refresh_interval_sec !== undefined) fileCfg.refresh_interval_sec = patch.refresh_interval_sec
  if (patch.pricing_interval_sec !== undefined) fileCfg.pricing_interval_sec = patch.pricing_interval_sec
  try {
    mkdirSync(dirname(CONFIG_FILE), { recursive: true })
    writeFileSync(CONFIG_FILE, JSON.stringify(fileCfg, null, 2), "utf8")
  } catch { /* 写入失败忽略 */ }
}