// OpenCode Go 数据接口封装
// 官方控制台改版后：用量改由 REST 接口 GET /console/api/go/status 提供，
// 认证使用 __Host-console_session cookie，并以 x-org-id 指定 workspace。
// 旧 /_server RPC 与按模型明细接口均已下线。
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

const DEFAULT_API_BASE = "https://opencode.ai"
const GO_STATUS_PATH = "/console/api/go/status"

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

interface GoMeter { startsAt?: string; resetsAt?: string; limitMicroCents?: string; usedMicroCents?: string }

// 官方用 microCents 表示额度：used/limit 得出已用百分比，resetsAt 得出距重置秒数
function meterToUsage(meter: GoMeter | undefined, fallbackResetsAt?: string): { usagePercent: number; resetInSec: number } | null {
  if (!meter) return null
  const limit = Number(meter.limitMicroCents)
  const used = Number(meter.usedMicroCents)
  if (!limit || !isFinite(limit) || !isFinite(used)) return null
  const resetsAt = meter.resetsAt || fallbackResetsAt
  const resetMs = resetsAt ? new Date(resetsAt).getTime() - Date.now() : 0
  const resetInSec = resetMs > 0 ? Math.round(resetMs / 1000) : 0
  const usagePercent = Math.round((used / limit) * 1000) / 10
  return { usagePercent, resetInSec }
}

// 纯解析：/console/api/go/status 的 JSON → Usage（便于单测）
export function parseGoStatus(raw: string): Usage | null {
  try {
    const j = JSON.parse(raw) as { access?: { endsAt?: string; meters?: { fiveHour?: GoMeter; week?: GoMeter; month?: GoMeter } } }
    const meters = j?.access?.meters
    if (!meters) return null
    const fallback = j?.access?.endsAt
    const rollingUsage = meterToUsage(meters.fiveHour, fallback)
    const weeklyUsage = meterToUsage(meters.week, fallback)
    const monthlyUsage = meterToUsage(meters.month, fallback)
    if (!rollingUsage || !weeklyUsage || !monthlyUsage) return null
    return { rollingUsage, weeklyUsage, monthlyUsage }
  } catch {
    return null
  }
}

// 新接口：GET /console/api/go/status，header x-org-id=workspace，cookie __Host-console_session
export async function fetchUsage(workspaceId: string, sessionCookie: string, signal?: AbortSignal): Promise<Usage | null> {
  if (!workspaceId || !sessionCookie) return { error: "not_configured" } as Usage
  const base = DEFAULT_API_BASE
  try {
    const res = await fetchWithTimeout(
      `${base}${GO_STATUS_PATH}`,
      {
        method: "GET",
        headers: {
          "accept": "application/json",
          "x-org-id": workspaceId,
          "cookie": `__Host-console_session=${sessionCookie}`,
          "user-agent": UA,
        },
      },
      REQUEST_TIMEOUT,
      signal,
    )
    if (res.status === 401 || res.status === 403) return { error: "cookie_expired" } as Usage
    if (!res.ok) return null
    const text = await res.text()
    return parseGoStatus(text)
  } catch {
    return null
  }
}

// 官方已下线按模型明细接口；保留签名以便调用方优雅降级（显示「无数据」）
export async function fetchUsageBreakdown(_workspaceId: string, _sessionCookie: string, _range: string, _signal?: AbortSignal): Promise<UsageBreakdown | null> {
  return null
}
