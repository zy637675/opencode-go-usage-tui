/** @jsxImportSource @opentui/solid */
import { createSignal, createEffect, onMount, onCleanup, Show, untrack } from "solid-js"
import type { JSX } from "@opentui/solid"
import type { TuiPluginApi, TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { loadConfig } from "../config"
import type { LoadedConfig } from "../config"
import { comparePricing, loadPricingStore, updatePricingStore, PricingError } from "../pricing"
import type { ModelPrice, PricingStore } from "../pricing"
import { getPricingSource } from "../sources"
import {
  configTick, sharedPricing, setSharedPricing, t, termCols, SIDEBAR_MIN_COLS,
  claimPricingPoll, setPricingBootTimer, setPricingPollTimer, getPricingPollTimer, releasePricingPoll,
} from "../state"
import { visualWidth, VERSION, toastTry } from "../helpers"
import { usePanelBox, useThemeColors } from "../hooks"

export function PricePanel(props: { theme: TuiThemeCurrent; api: TuiPluginApi }): JSX.Element {
  const [open, setOpen] = createSignal(true)
  const [pricingStore, setPricingStore] = createSignal<PricingStore | null>(null)
  const [priceError, setPriceError] = createSignal("")
  const [priceLoading, setPriceLoading] = createSignal(false)
  // 渲染强制刷新计数：列表首帧常在数据到达使面板变高的瞬时布局中测量，留下
  // "模型间空行"；该残留会在一次额外重渲染（重新测量文本高度）后消失。
  const [renderTick, setRenderTick] = createSignal(0)
  // 列表就绪标记：sharedPricing 数据到达那帧盒子常在重布局，直接渲染列表会命中
  // "未稳定测量"。故数据到达后延迟一帧再创建列表文本
  const [listReady, setListReady] = createSignal(false)
  createEffect(() => {
    const p = sharedPricing()
    if (p && p.models.length > 0) {
      const id = setTimeout(() => setListReady(true), 150)
      onCleanup(() => clearTimeout(id))
    } else {
      setListReady(false)
    }
  })
  // 列表就绪后再强制若干次重渲染，让 @opentui 在稳定布局下重新测量每行高度，自愈空行
  createEffect(() => {
    if (!(listReady() && sharedPricing())) return
    const t1 = setTimeout(() => setRenderTick((v) => v + 1), 250)
    const t2 = setTimeout(() => setRenderTick((v) => v + 1), 600)
    const t3 = setTimeout(() => setRenderTick((v) => v + 1), 1000)
    onCleanup(() => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) })
  })
  // 记录变化的模型：modelId -> 变化类别集合（added/pricing/limits），用于行高亮与颜色区分
  const [changedModels, setChangedModels] = createSignal<Map<string, Set<string>>>(new Map<string, Set<string>>())
  // 行内展开：当前展开的模型 id（单选 accordion）
  const [expandedId, setExpandedId] = createSignal<string | null>(null)
  const [cfg, setCfg] = createSignal<LoadedConfig>(loadConfig())
  createEffect(() => { void configTick(); setCfg(loadConfig()) })
  const { boxRef, panelWidth, onSizeChange, syncPanelWidth } = usePanelBox(() => setRenderTick((v) => v + 1))
  const colors = useThemeColors(props.theme)
  let priceController: AbortController | null = null

  // 轮询等待布局就绪：首帧 boxEl.width 尚未测量（为 0）时文本会按临时窄宽度折行，
  // 产生"模型间空行"。宽度就绪那一刻强制重渲染自愈（上限 50 次 × 80ms 防泄漏）
  let widthSyncTimer: ReturnType<typeof setTimeout> | null = null
  onMount(() => {
    // —— 宽度同步轮询 ——
    let tries = 0
    const syncWidth = () => {
      tries++
      if (syncPanelWidth()) {
        setRenderTick((v) => v + 1)
        // 补一次延迟 tick：覆盖 onSizeChange 防抖窗口结束后的稳定态
        widthSyncTimer = setTimeout(() => setRenderTick((v) => v + 1), 150)
        return
      }
      if (tries < 50) widthSyncTimer = setTimeout(syncWidth, 80)
    }
    widthSyncTimer = setTimeout(syncWidth, 30)

    // —— 首次加载 + 轮询单例启动 ——
    // 全进程仅首个实例启动；数据信号 sharedPricing 为模块级，实例间共享
    const pollOwnerToken = {}
    if (claimPricingPoll(pollOwnerToken)) {
      setPricingBootTimer(setTimeout(() => {
        const store = loadPricingStore()
        if (store.current.models.length > 0) {
          setSharedPricing(store.current)
          setPricingStore(store)
        }
        refreshPricing()
        // 周期刷新 + 配置热更新 + 失败退避：setTimeout 链随 configTick 重建，
        // 修改限额刷新间隔立即生效；连续失败 3 次后间隔拉长 5 倍（封顶 10 分钟）。
        // 必须 untrack 包裹 refreshPricing：其内部同步读取 priceLoading 信号，
        // 否则 effect 会依赖 priceLoading 并在其翻转时反复重跑，形成自循环
        createEffect(() => {
          void configTick()
          let cancelled = false
          let failures = 0
          const schedule = async () => {
            const ok = await untrack(() => refreshPricing())
            if (cancelled) return
            failures = ok ? 0 : failures + 1
            const base = loadConfig().pricingIntervalMs
            const delay = failures >= 3 ? Math.min(base * 5, 600000) : base
            setPricingPollTimer(setTimeout(schedule, delay))
            getPricingPollTimer()?.unref?.()
          }
          schedule()
          onCleanup(() => {
            cancelled = true
            const tm = getPricingPollTimer()
            if (tm) { clearTimeout(tm); setPricingPollTimer(null) }
          })
        })
      }, 2000))
    }

    // —— 卸载清理：必须嵌在 onMount 内注册（与用量面板同型）。宿主环境下
    // 组件体顶层的 onCleanup 不触发，实例滞留使渲染子树随 /session 切换累积
    onCleanup(() => {
      if (widthSyncTimer) clearTimeout(widthSyncTimer)
      releasePricingPoll(pollOwnerToken)
    })
  })

  async function refreshPricing(): Promise<boolean> {
    if (priceLoading()) return false
    setPriceLoading(true)
    setPriceError("")
    priceController?.abort()
    priceController = new AbortController()
    try {
      const data = await getPricingSource().fetch()
      const store = updatePricingStore(data)
      setSharedPricing(data)
      setPricingStore(store)
      const prev = store.previous
      if (prev && prev.fetchTime !== data.fetchTime) {
        const diff = comparePricing(prev, data)
        if (diff.hasChanges) {
          const m = new Map<string, Set<string>>()
          for (const c of diff.changes) {
            if (c.type === "removed") continue
            const cat = c.type === "added" ? "added" : c.type === "pricing" ? "pricing" : "limits"
            if (!m.has(c.modelId)) m.set(c.modelId, new Set())
            m.get(c.modelId)!.add(cat)
          }
          setChangedModels(m)
          toastTry(props.api, {
            variant: "info",
            title: t("priceChanged"),
            message: t("priceChangesSummary", {
              t: diff.summary.total,
              a: diff.summary.added,
              r: diff.summary.removed,
              l: diff.summary.limitChanges,
            }),
          })
        } else {
          setChangedModels(new Map<string, Set<string>>())
        }
      } else {
        setChangedModels(new Map<string, Set<string>>())
      }
      return true
    } catch (e) {
      // 区分"官方页面结构变更"（format）与其他失败（网络/HTTP）
      setPriceError(e instanceof PricingError && e.kind === "format" ? t("priceErrorFormat") : t("priceError"))
      return false
    } finally {
      setPriceLoading(false)
      priceController = null
    }
  }

  function visualPadEnd(s: string, w: number): string {
    const cur = visualWidth(s)
    if (cur >= w) return s
    return s + " ".repeat(w - cur)
  }

  function abbreviateName(name: string, maxLen: number): string {
    if (visualWidth(name) <= maxLen) return name
    let out = ""
    let w = 0
    for (const c of name) {
      const cw = visualWidth(c)
      if (w + cw > maxLen - 1) break
      out += c
      w += cw
    }
    return out + "…"
  }

  // 左标签 + 自动填充 + 右值（宽度信号化，避免读实时 boxEl.width）
  function justify(label: string, value: string): string {
    void renderTick()
    const outer = panelWidth()
    const gauge = Math.max(10, outer - 4)
    const used = visualWidth(label) + visualWidth(value)
    const gap = Math.max(1, gauge - used)
    return label + " ".repeat(gap) + value
  }

  // 近期新增：历史记录（最近 10 次抓取）中出现过 added 的模型——即使不在关注列表也始终显示，
  // 保证官方上新不会被关注过滤永久隐藏
  const recentlyAdded = (id: string) => (pricingStore()?.history ?? []).some((h) => h.changes.some((c) => c.type === "added" && c.modelId === id))

  function renderLimitRow(m: ModelPrice) {
    const cats = changedModels().get(m.id)
    const expanded = expandedId() === m.id
    const name = abbreviateName(m.name, 18)
    const cap = m.usageLimit != null ? String(m.usageLimit) : ""
    const badge = m.promo ? (m.promo.multiplier != null ? `${m.promo.multiplier}x` : "*") : ""
    const req = badge + cap || "\u2014"
    // 仅用颜色区分，不改缩进，名称始终与表头对齐
    // 新增=绿色；价格变化=主色；限额/用量上限变化=橙色；普通行=常规色
    const fg = cats?.has("added") ? colors().success
      : cats?.has("pricing") ? colors().primary
      : cats?.has("limits") ? colors().warning
      : colors().text
    // 行尾展开指示符（右对齐，不挤占名称列）
    const ind = expanded ? " \u25be" : " \u25b8"
    const row = (
      <text fg={fg} selectable={false} onMouseUp={(e) => { e.preventDefault(); setExpandedId(expanded ? null : m.id) }}>
        {justify(name, req + ind)}
      </text>
    )
    if (!expanded) return row
    return <>{row}{renderPriceDetail(m)}</>
  }

  // 行内展开的价格+元数据详情（垂直清单，字段含涨跌箭头）
  // 多档模型按档位逐块展示；单档模型维持紧凑四行
  function renderPriceDetail(m: ModelPrice): JSX.Element[] {
    const prev = pricingStore()?.previous?.models.find((x) => x.id === m.id)
    const prevVariants = prev?.variants
    // 变更字段渲染：当前值按方向着色（升=红/降=绿按语义），旧值内联为 muted"（旧N）"省宽；
    // 仍保留宽度守卫，极端窄时省略旧值防折行
    const fmtNumPrice = (n: number) => `$${n}`
    // 0 显示为"—"（无数据）；负数如实显示（防御：差值模拟等场景）
    const fmtNumLimit = (n: number) => (n === 0 ? "\u2014" : n.toLocaleString("en-US"))
    const availW = Math.max(12, panelWidth() - 4)
    const fieldLine = (labelPad: string, cur: number | null, old: number | null, numPart: (n: number) => string, unit: string, increaseIsGood: boolean, oldIsPromo = false): JSX.Element => {
      if (cur == null) {
        return <text fg={colors().muted} selectable={false}>{labelPad + "-"}</text>
      }
      const curText = numPart(cur)
      if (old == null || old === cur) {
        return <text fg={colors().muted} selectable={false}>{labelPad + curText + unit}</text>
      }
      const up = cur > old
      const good = increaseIsGood === up
      const curFg = good ? colors().success : colors().error
      const arrow = up ? " \u2191" : " \u2193"
      const oldSnippet = oldIsPromo ? t("priceWas", { v: numPart(old) }) : t("pricePrev", { v: numPart(old) })
      // 方案A：显示旧值时省略箭头（方向由 旧值vs当前值+颜色 表达）；仅当无箭头也放不下
      // 时才回退为"箭头+当前值"（无旧值），保证不折行
      const showOld = visualWidth(labelPad) + visualWidth(curText + oldSnippet + unit) <= availW
      return (
        <text selectable={false}>
          <span style={{ fg: colors().muted }}>{labelPad}</span>
          <span style={{ fg: curFg }}>{curText}</span>
          {showOld ? <span style={{ fg: colors().muted }}>{oldSnippet}</span> : null}
          <span style={{ fg: colors().muted }}>{unit}</span>
          {showOld ? null : <span style={{ fg: curFg }}>{arrow}</span>}
        </text>
      )
    }
    const pad13 = (s: string) => visualPadEnd(s, 10)
    const lines: JSX.Element[] = []
    if (m.promo) {
      const labelPrefix = `  \u251c ${t("pricePromoLabel")}: `
      const labelMax = Math.max(4, availW - visualWidth(labelPrefix))
      lines.push(<text fg={colors().warning} selectable={false}>{labelPrefix + abbreviateName(m.promo.label, labelMax)}</text>)
    }
    const tiers = m.variants
    const hasTiers = tiers.length > 1

    if (tiers.length === 0) {
      // 防御：解析异常导致无任何档位时优雅降级，绝不解引用 undefined（否则整个 TUI 崩溃）
      lines.push(<text fg={colors().muted} selectable={false}>{`  \u251c ${t("noData")}`}</text>)
    } else if (hasTiers) {
      tiers.forEach((v, ti) => {
        const isLastTier = ti === tiers.length - 1
        lines.push(<text fg={colors().muted} selectable={false}>{`  \u251c ${t("priceTier")}: ${v.label}`}</text>)
        const inner = isLastTier ? " " : "\u2502"
        const prevV = prevVariants?.find((p) => p.label === v.label) ?? prevVariants?.[ti]
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceInput")}:`), v.pricing.input, prevV?.pricing.input ?? null, fmtNumPrice, "/MTok", false))
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceOutput")}:`), v.pricing.output, prevV?.pricing.output ?? null, fmtNumPrice, "/MTok", false))
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceCacheRead")}:`), v.pricing.cachedRead, prevV?.pricing.cachedRead ?? null, fmtNumPrice, "/MTok", false))
        lines.push(fieldLine(pad13(`  ${inner} ${t("priceCacheWrite")}:`), v.pricing.cachedWrite, prevV?.pricing.cachedWrite ?? null, fmtNumPrice, "/MTok", false))
      })
    } else {
      const v = tiers[0]
      lines.push(fieldLine(pad13(`  \u251c ${t("priceInput")}:`), v.pricing.input, prev?.pricing.input ?? null, fmtNumPrice, "/MTok", false))
      lines.push(fieldLine(pad13(`  \u251c ${t("priceOutput")}:`), v.pricing.output, prev?.pricing.output ?? null, fmtNumPrice, "/MTok", false))
      lines.push(fieldLine(pad13(`  \u251c ${t("priceCacheRead")}:`), v.pricing.cachedRead, prev?.pricing.cachedRead ?? null, fmtNumPrice, "/MTok", false))
      lines.push(fieldLine(pad13(`  \u251c ${t("priceCacheWrite")}:`), v.pricing.cachedWrite, prev?.pricing.cachedWrite ?? null, fmtNumPrice, "/MTok", false))
    }

    const orig = m.originalLimits
    const hasLimits = m.limits.fiveHour > 0 || m.limits.weekly > 0 || m.limits.monthly > 0
    if (hasLimits) {
      const limitFields: [string, number, number | null, boolean][] = [
        [t("priceReq5h"), m.limits.fiveHour, orig?.fiveHour ?? prev?.limits.fiveHour ?? null, !!orig],
        [t("priceReqWeek"), m.limits.weekly, orig?.weekly ?? prev?.limits.weekly ?? null, !!orig],
        [t("priceReqMonth"), m.limits.monthly, orig?.monthly ?? prev?.limits.monthly ?? null, !!orig],
      ]
      for (const [fl, cur, old, isPromo] of limitFields) {
        lines.push(fieldLine(pad13(`  \u251c ${fl}:`), cur, old, fmtNumLimit, "", true, isPromo))
      }
    }

    if (m.originalUsageLimit != null && m.usageLimit != null) {
      lines.push(fieldLine(pad13(`  \u251c ${t("priceUsage")}:`), m.usageLimit, m.originalUsageLimit, fmtNumPrice, "", true, true))
    }

    const meta: [string, string][] = []
    if (m.sdk) meta.push([t("priceSdk"), m.sdk])
    if (m.retention) meta.push([t("priceRetention"), m.retention])
    if (m.training) meta.push([t("priceTraining"), m.training])
    meta.forEach(([ml, mv], i) => {
      const conn = i < meta.length - 1 ? "\u251c" : "\u2514"
      lines.push(<text fg={colors().muted} selectable={false}>{pad13(`  ${conn} ${ml}:`) + mv}</text>)
    })
    return lines
  }

  const sep = () => {
    void renderTick()
    const outer = panelWidth()
    return "\u2500".repeat(Math.max(1, outer - 4))
  }

  // 窄屏保护：终端总列数不足时整体隐藏（仿原生侧栏隐藏行为，最大化后恢复）
  return (
    <Show when={termCols() >= SIDEBAR_MIN_COLS}>
    <box
      border
      borderColor={colors().border}
      paddingLeft={1}
      paddingRight={1}
      flexDirection="column"
      gap={0}
      ref={boxRef}
      onSizeChange={onSizeChange}
      >
      <text selectable={false} onMouseUp={() => setOpen(o => !o)}>
        <span style={{ fg: colors().muted }}>{open() ? "\u25bc " : "\u25b6 "}</span>
        <span style={{ fg: colors().primary }}><b>{t("priceTitle")}</b></span>
        <Show when={sharedPricing()}>
          <span style={{ fg: colors().muted }}> ({sharedPricing()!.models.length})</span>
        </Show>
        <span style={{ fg: colors().muted }}>{sep().slice(visualWidth((open() ? "\u25bc " : "\u25b6 ") + t("priceTitle") + (sharedPricing() ? ` (${sharedPricing()!.models.length})` : "")))}</span>
      </text>

      <Show when={open()}>
        <text fg={colors().muted} selectable={false}>
          {justify(t("priceModelCol"), t("priceReqs"))}
        </text>
        <text fg={colors().muted} selectable={false}>{sep()}</text>

        <Show when={priceLoading() || !sharedPricing()} fallback={
          <Show when={sharedPricing()} fallback={
            <text fg={colors().muted} selectable={false}>{t("priceLoading")}</text>
          }>
            {listReady() ? sharedPricing()!.models.filter((m) => {
              // 关注列表：无列表显示全部；本次或近期新增的模型即使不在关注列表也始终显示
              return cfg().focusModels.length === 0
                || cfg().focusModels.includes(m.id)
                || changedModels().get(m.id)?.has("added") === true
                || recentlyAdded(m.id)
            }).map((m) => renderLimitRow(m)) : null}
            <text fg={colors().muted} selectable={false}>
              {justify(t("priceUpdated"), new Date(sharedPricing()!.fetchTime).toLocaleTimeString())}
            </text>
            <Show when={priceError()}>
              <text fg={colors().error} selectable={false}>{priceError()}</text>
            </Show>
            <Show when={pricingStore() && pricingStore()!.history.length > 0}>
              <text fg={colors().warning} selectable={false}>
                {t("priceChangesSummary", {
                  t: pricingStore()!.history[0].summary.total,
                  a: pricingStore()!.history[0].summary.added,
                  r: pricingStore()!.history[0].summary.removed,
                  l: pricingStore()!.history[0].summary.limitChanges,
                })}
              </text>
            </Show>
            <Show when={changedModels().size > 0}>
              <text fg={colors().muted} selectable={false}>{t("legendChanged")}</text>
            </Show>
            <Show when={pricingStore() && pricingStore()!.history.length > 0 && pricingStore()!.history[0].summary.total > 0}>
              <text fg={colors().muted} selectable={false}>
                {`${t("changelogTitle")} (${new Date(pricingStore()!.history[0].fetchTime).toLocaleTimeString()})`}
              </text>
              {pricingStore()!.history[0].changes.slice(0, 12).map((c) => {
                const label = c.type === "added" ? t("typeAdded")
                  : c.type === "removed" ? t("typeRemoved")
                  : c.type === "pricing" ? t("typePricing")
                  : t("typeLimits")
                const fg = c.type === "added" ? colors().success
                  : c.type === "removed" ? colors().error
                  : c.type === "pricing" ? colors().primary
                  : colors().warning
                return <text fg={fg} selectable={false}>{`  ${label} ${abbreviateName(c.modelName, 20)}`}</text>
              })}
            </Show>
          </Show>
        }>
          <text fg={colors().muted} selectable={false}>{t("priceLoading")}</text>
        </Show>
      </Show>
    </box>
    </Show>
  )
}