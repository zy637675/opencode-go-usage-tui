// 模块级共享状态：configTick / 语言 / 价格数据与轮询单例 / 窄屏宽度
import { createSignal } from "solid-js"
import { createT, detectLang } from "./i18n"
import type { LangCode } from "./i18n"
import type { PricingData } from "./pricing"

// /go-config 保存配置后递增，面板监听它立即刷新
export const [configTick, setConfigTick] = createSignal(0)

// 模块级共享语言信号：/go-lang 或首次引导切换后，面板和命令实时响应
export const [langCode, setLangCode] = createSignal<LangCode>(detectLang())
export const t = createT(() => langCode())

// 模块级共享价格数据：PricePanel 抓取后写入，/go-settings 设置关注模型时读取
export const [sharedPricing, setSharedPricing] = createSignal<PricingData | null>(null)

// ── 价格轮询单例闸门 ─────────────────────────────
// /session 切换会重复挂载 PricePanel 且宿主可能不销毁旧实例，全进程仅允许首个实例
// 启动轮询，防止计时器叠加导致渲染风暴与卡死。用函数访问（ESM 中 import 的 let 不可赋值）
let _pricingPollStarted = false
let _pricingBootTimer: ReturnType<typeof setTimeout> | null = null
let _pricingPollTimer: ReturnType<typeof setTimeout> | null = null
let _pricingPollOwner: object | null = null

export function claimPricingPoll(token: object): boolean {
  if (_pricingPollStarted) return false
  _pricingPollStarted = true
  _pricingPollOwner = token
  return true
}

export function setPricingBootTimer(t: ReturnType<typeof setTimeout> | null): void {
  _pricingBootTimer = t
}

export function setPricingPollTimer(t: ReturnType<typeof setTimeout> | null): void {
  _pricingPollTimer = t
}

export function getPricingPollTimer(): ReturnType<typeof setTimeout> | null {
  return _pricingPollTimer
}

export function releasePricingPoll(token: object): void {
  if (_pricingPollOwner !== token) return
  if (_pricingBootTimer) { clearTimeout(_pricingBootTimer); _pricingBootTimer = null }
  if (_pricingPollTimer) { clearTimeout(_pricingPollTimer); _pricingPollTimer = null }
  _pricingPollOwner = null
  _pricingPollStarted = false
}

// ── 窄屏保护：仿原生"窄窗隐藏侧栏"行为 ─────────────
// 终端总列数低于阈值时整体隐藏两个面板，让出空间给主区（阈值可调）
export const SIDEBAR_MIN_COLS = 90
export const [termCols, setTermCols] = createSignal<number>(
  (typeof process !== "undefined" && (process as any).stdout?.columns) || 100
)
try {
  ;(process as any).stdout.on("resize", () => {
    const c = (((process as any).stdout?.columns as number) | 0)
    if (c > 0) setTermCols(c)
  })
} catch {}