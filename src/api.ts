// OpenCode Go 数据接口封装（用量聚合 + 按模型明细）
// 统一超时：所有请求走 fetchWithTimeout；外部 signal 用于卸载时联动中止
import { loadConfig } from "./config"

export interface Usage {
  rollingUsage: { usagePercent: number; resetInSec: number }
  weeklyUsage: { usagePercent: number; resetInSec: number }
  monthlyUsage: { usagePercent: number; resetInSec: number }
  error?: string
}

export interface ModelUsageRow {
  model: string
  name: string
  cost: number          // 单位 1e-8 美元
  quotaCost: number
  multiplier: number
  estimated: boolean
  contributionPercent: number
}

export interface UsageBreakdown {
  usage: number
  limit: number
  usagePercent: number
  rows: ModelUsageRow[]
}

export const REQUEST_TIMEOUT = 10000

const DEFAULT_USAGE_ENDPOINT = "https://opencode.ai/_server"
const DEFAULT_USAGE_AGG_ID = "c7389bd0e731f80f49593e5ee53835475f4e28594dd6bd83eb229bab753498cd"
const DEFAULT_USAGE_DETAILS_ID = "ba154d05c4028a885b8c753f9def7e45d87eb982e65fa8b14254cbe636168914"

const USAGE_AGG_ID = DEFAULT_USAGE_AGG_ID
const USAGE_DETAILS_ID = DEFAULT_USAGE_DETAILS_ID

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"

export async function fetchWithTimeout(url: string, opts: RequestInit, ms: number, externalSignal?: AbortSignal): Promise<Response> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), ms)
  const onAbort = () => ctrl.abort()
  externalSignal?.addEventListener("abort", onAbort)
  const signal = externalSignal ? AbortSignal.any([ctrl.signal, externalSignal]) : ctrl.signal
  try {
    return await fetch(url, { ...opts, signal })
  } finally {
    clearTimeout(timer)
    externalSignal?.removeEventListener("abort", onAbort)
  }
}

export async function fetchUsage(workspaceId: string, authCookie: string, signal?: AbortSignal): Promise<Usage | null> {
  if (!workspaceId || !authCookie) return { error: "not_configured" } as Usage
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
          "user-agent": UA,
        },
        body: JSON.stringify({
          t: { t: 9, i: 0, l: 1, a: [{ t: 1, s: workspaceId }], o: 0 },
          f: 31,
          m: [],
        }),
      },
      REQUEST_TIMEOUT,
      signal,
    )
    const text = await res.text()
    if (!res.ok) {
      if (res.status === 302) return { error: "cookie_expired" } as Usage
      return null
    }
    if (text.includes("/auth/authorize") || text.includes("location")) {
      return { error: "cookie_expired" } as Usage
    }
    const extract = (key: string): { resetInSec: number; usagePercent: number } | null => {
      const m = text.match(new RegExp(`${key}:[^}]*?\\{status:"[^"]*",resetInSec:(\\d+),usagePercent:([\\d.]+)`))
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

// ── 按模型用量明细（对齐 opencode.ai 仪表盘"模型/用量/配额/%"表） ──────────
// 官方通过 Solid server-function 下发：args 中第二个 actor 的 s 指定时间范围：
// rolling(5小时)/weekly/monthly
export async function fetchUsageBreakdown(workspaceId: string, authCookie: string, range: string, signal?: AbortSignal): Promise<UsageBreakdown | null> {
  if (!workspaceId || !authCookie) return null
  const args = { t: { t: 9, i: 0, l: 2, a: [{ t: 1, s: workspaceId }, { t: 1, s: range }], o: 0 }, f: 31, m: [] }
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
          "user-agent": UA,
        },
        body: JSON.stringify(args),
      },
      8000,
      signal,
    )
    if (!res.ok) return null
    const text = await res.text()
    const usageM = text.match(/usage:(\d+)/)
    const limitM = text.match(/limit:(\d+)/)
    const pctM = text.match(/usagePercent:([\d.]+)/)
    // 手动扫描 + 硬上限：杜绝正则全局循环的灾难性回溯/死循环（曾致同步卡死）
    const rows: ModelUsageRow[] = []
    let pos = 0
    let guard = 0
    while (guard++ < 200) {
      const s = text.indexOf('{model:"', pos)
      if (s < 0) break
      const e = text.indexOf("}", s)
      if (e < 0 || e - s > 600) break
      const block = text.slice(s, e + 1)
      const nm = block.match(/model:"([^"]*)"/)
      const name = block.match(/name:"([^"]*)"/)?.[1]
      const cost = block.match(/cost:([\d.]+)/)?.[1]
      const qc = block.match(/quotaCost:([\d.]+)/)?.[1]
      const mul = block.match(/multiplier:([\d.]+)/)?.[1]
      const est = block.match(/estimated:(!?\w+)/)?.[1]
      const contrib = block.match(/contributionPercent:([\d.]+)/)?.[1]
      if (nm && name != null && cost != null) {
        rows.push({
          model: nm[1], name, cost: Number(cost),
          quotaCost: qc ? Number(qc) : 0, multiplier: mul ? Number(mul) : 1,
          estimated: est === "!0" || est === "true", contributionPercent: contrib ? Number(contrib) : 0,
        })
      }
      pos = e + 1
    }
    if (!usageM || !limitM || !pctM) return null
    const usage = Number(usageM[1])
    // 有用量却无行 → 解析异常；用量为 0 且无行 → 合法"无数据"状态
    if (usage > 0 && rows.length === 0) return null
    return { usage, limit: Number(limitM[1]), usagePercent: Number(pctM[1]), rows }
  } catch {
    return null
  }
}