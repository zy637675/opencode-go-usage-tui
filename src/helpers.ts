// 共享工具函数与常量
import { t } from "./state"
import type { TuiPluginApi } from "@opencode-ai/plugin/tui"

declare const __PLUGIN_VERSION__: string
export const VERSION: string = __PLUGIN_VERSION__

export function formatReset(sec: number): string {
  if (sec <= 0) return t("resetDone")
  const d = Math.floor(sec / 86400)
  const h = Math.floor((sec % 86400) / 3600)
  const m = Math.floor((sec % 3600) / 60)
  if (d > 0) return t("dayHour", { d, h })
  if (h > 0) return t("hourMin", { h, m })
  return t("minute", { m })
}

export function progressBar(percent: number, width: number): string {
  const clamped = Math.max(0, Math.min(100, percent))
  const filled = Math.round((clamped / 100) * width)
  const empty = Math.max(0, width - filled)
  return "\u2588".repeat(filled) + "\u2591".repeat(empty)
}

export function visualWidth(s: string): number {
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

export const FALLBACK = {
  primary: "#8B9DAF",
  text: "#C5C5BB",
  muted: "#7A7A72",
  success: "#9CAF8B",
  warning: "#C5B88D",
  error: "#B08A8A",
  border: "#6B6B63",
} as const

export function hex(raw: any): string {
  if (typeof raw === "string" && raw.startsWith("#") && raw.length >= 7) return raw
  if (raw && typeof raw === "object" && typeof raw.r === "number") {
    const r = Math.round(raw.r * 255), g = Math.round(raw.g * 255), b = Math.round(raw.b * 255)
    return "#" + [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("")
  }
  return ""
}

export function kvTryGet(api: TuiPluginApi, key: string): string | undefined {
  try { return api.kv.get<string>(key) } catch { return undefined }
}
export function kvTrySet(api: TuiPluginApi, key: string, val: unknown): void {
  try { api.kv.set(key, val) } catch { /* 忽略 */ }
}

// 安全 toast：宿主 API 变化/缺失时降级为无操作，避免崩溃
export function toastTry(api: TuiPluginApi, opts: unknown): void {
  try { (api as any).ui?.toast?.(opts) } catch { /* 忽略 */ }
}