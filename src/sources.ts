// 取数适配层：把「数据从哪来、怎么解析」与业务面板解耦。
// 面板只依赖下面两个接口；将来官方若提供正式 API，只需在此新增一个实现并在 getter 里切换，
// 无需改动任何面板代码。
import { fetchUsage, fetchUsageBreakdown } from "./api"
import { fetchPricing } from "./pricing"
import type { Usage, UsageBreakdown } from "./api"
import type { PricingData } from "./pricing"

export interface UsageSource {
  readonly name: string
  fetchAggregate(workspaceId: string, authCookie: string, signal?: AbortSignal): Promise<Usage | null>
  fetchBreakdown(workspaceId: string, authCookie: string, range: string, signal?: AbortSignal): Promise<UsageBreakdown | null>
}

export interface PricingSource {
  readonly name: string
  fetch(): Promise<PricingData>
}

// 默认实现：用量走 _server RPC；定价走 docs 页 HTML 解析
const serverRpcUsageSource: UsageSource = {
  name: "server-rpc",
  fetchAggregate: fetchUsage,
  fetchBreakdown: fetchUsageBreakdown,
}

const docsHtmlPricingSource: PricingSource = {
  name: "docs-html",
  fetch: fetchPricing,
}

// 未来：可在此按配置/探测返回不同实现（如 "official-api"），面板无需改动
export function getUsageSource(): UsageSource {
  return serverRpcUsageSource
}

export function getPricingSource(): PricingSource {
  return docsHtmlPricingSource
}
