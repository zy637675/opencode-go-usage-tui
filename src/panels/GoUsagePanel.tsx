/** @jsxImportSource @opentui/solid */
import { createSignal, createEffect, onMount, onCleanup, Show } from "solid-js"
import type { JSX } from "@opentui/solid"
import type { TuiPluginApi, TuiThemeCurrent } from "@opencode-ai/plugin/tui"
import { loadConfig, WARN_THRESHOLD } from "../config"
import type { LoadedConfig } from "../config"
import { getUsageSource } from "../sources"
import type { Usage, UsageBreakdown } from "../api"
import { configTick, termCols, SIDEBAR_MIN_COLS, t } from "../state"
import { formatReset, progressBar, visualWidth, VERSION } from "../helpers"
import { usePanelBox, useThemeColors } from "../hooks"

export function GoUsagePanel(props: { theme: TuiThemeCurrent; api: TuiPluginApi }): JSX.Element {
  const [usage, setUsage] = createSignal<Usage | null>(null)
  const [open, setOpen] = createSignal(true)
  const [error, setError] = createSignal("")
  const [configured, setConfigured] = createSignal(true)
  const [lastUpdated, setLastUpdated] = createSignal("")
  const [cfg, setCfg] = createSignal<LoadedConfig>(loadConfig())
  // 按模型用量明细：已展开的时间范围集合（可同时展开多个）+ 各范围缓存（undefined=未取）
  const [detailRanges, setDetailRanges] = createSignal<Set<"rolling" | "weekly" | "monthly">>(new Set())
  const [modelUsage, setModelUsage] = createSignal<Partial<Record<"rolling" | "weekly" | "monthly", UsageBreakdown | null>>>({})
  // 强制重渲染计数：展开/收起引起布局过渡时 @opentui 可能把相邻文本测成两行高（空行），
  // 延迟重渲染可重新测量并自愈
  const [uiTick, setUiTick] = createSignal(0)
  createEffect(() => { void configTick(); setCfg(loadConfig()) })
  const { boxRef, panelWidth, onSizeChange } = usePanelBox()
  let abortController: AbortController | null = null
  let isRefreshing = false
  // 进行中的按模型明细请求，卸载时统一中止
  const breakdownAborts = new Set<AbortController>()

  function cleanupPendingRequest() {
    if (abortController) { abortController.abort(); abortController = null }
  }

  async function refresh(): Promise<boolean> {
    if (isRefreshing) return false
    const cfg = loadConfig()
    if (!cfg.workspaceId || !cfg.authCookie) {
      setConfigured(false)
      setUsage(null)
      setError("")
      return false
    }
    setConfigured(true)
    abortController?.abort()
    abortController = new AbortController()
    const signal = abortController.signal
    isRefreshing = true
    try {
      const u = await getUsageSource().fetchAggregate(cfg.workspaceId, cfg.authCookie, signal)
      if (signal.aborted) return false
      if (u === null) { setError(t("queryFailed")); return false }
      if (u.error === "cookie_expired") { setError(t("cookieExpired")); return false }
      if (u.error === "not_configured") { setConfigured(false); return false }
      setUsage(u)
      setLastUpdated(new Date().toLocaleTimeString())
      setError("")
      detailRanges().forEach((r) => refreshModelUsage(r))
      // 数据到达后强制重测：清除 @opentui 布局过渡期的空行残留
      setTimeout(() => setUiTick((v) => v + 1), 150)
      setTimeout(() => setUiTick((v) => v + 1), 500)
      return true
    } catch {
      setError(t("queryFailed"))
      return false
    } finally {
      isRefreshing = false
    }
  }

  onMount(() => {
    // 周期刷新 + 配置热更新 + 失败退避：setTimeout 链随 configTick 重建，
    // 修改刷新间隔立即生效；连续失败 3 次后间隔拉长 5 倍（封顶 10 分钟）
    createEffect(() => {
      void configTick()
      let cancelled = false
      let timer: ReturnType<typeof setTimeout> | null = null
      let failures = 0
      const schedule = async () => {
        const ok = await refresh()
        if (cancelled) return
        failures = ok ? 0 : failures + 1
        const base = loadConfig().refreshIntervalMs
        const delay = failures >= 3 ? Math.min(base * 5, 600000) : base
        timer = setTimeout(schedule, delay)
        timer.unref?.()
      }
      schedule()
      onCleanup(() => {
        cancelled = true
        if (timer) clearTimeout(timer)
      })
    })
    onCleanup(() => {
      cleanupPendingRequest()
      breakdownAborts.forEach((c) => c.abort())
      breakdownAborts.clear()
    })
  })

  const colors = useThemeColors(props.theme)

  const barW = () => Math.max(4, Math.min(12, panelWidth() - 34))

  const colorFor = (percent: number) => {
    const c = colors()
    if (percent >= WARN_THRESHOLD * 100) return c.error
    if (percent >= 50) return c.warning
    return c.success
  }

  // 按模型用量明细助手
  const fmtUsd = (v: number, d = 2) => `$${(v / 1e8).toFixed(d)}`
  const fmtPct = (v: number) => `${Math.round(v * 10) / 10}%`
  const padEnd = (s: string, w: number) => { const cur = visualWidth(s); return cur >= w ? s : s + " ".repeat(w - cur) }
  const padStart = (s: string, w: number) => { const cur = visualWidth(s); return cur >= w ? s : " ".repeat(w - cur) + s }
  const abbrevName = (name: string, maxLen: number): string => {
    if (visualWidth(name) <= maxLen) return name
    let out = ""
    let w = 0
    for (const c of name) {
      const cw = visualWidth(c)
      if (w + cw > maxLen - 1) break
      out += c
      w += cw
    }
    return out + "\u2026"
  }
  async function refreshModelUsage(range: "rolling" | "weekly" | "monthly") {
    const cfg = loadConfig()
    if (!cfg.workspaceId || !cfg.authCookie) return
    const ctrl = new AbortController()
    breakdownAborts.add(ctrl)
    try {
      const data = await getUsageSource().fetchBreakdown(cfg.workspaceId, cfg.authCookie, range, ctrl.signal)
      setModelUsage((prev) => ({ ...prev, [range]: data }))
    } finally {
      breakdownAborts.delete(ctrl)
    }
  }
  function toggleDetail(range: "rolling" | "weekly" | "monthly") {
    setDetailRanges((prev) => {
      const next = new Set(prev)
      if (next.has(range)) next.delete(range)
      else next.add(range)
      return next
    })
    if (modelUsage()[range] === undefined || modelUsage()[range] === null) refreshModelUsage(range)
    // 布局过渡后强制重测，清除可能的空行
    setTimeout(() => setUiTick((v) => v + 1), 150)
    setTimeout(() => setUiTick((v) => v + 1), 500)
  }
  const renderModelUsageTable = (range: "rolling" | "weekly" | "monthly"): JSX.Element[] => {
    const st = modelUsage()[range]
    if (st === undefined) return [<text fg={colors().muted} selectable={false}>{t("loading")}</text>]
    if (st === null) return [<text fg={colors().muted} selectable={false}>{t("queryFailed")}</text>]
    if (st.rows.length === 0) return [<text fg={colors().muted} selectable={false}>{t("noData")}</text>]
    try {
      // 模型块布局：名称+占用%一行，用量/配额各缩进一行（内容短、永不换行）
      const avail = Math.max(12, panelWidth() - 4)
      const pctW = Math.max(visualWidth(t("usageColPct")), ...st.rows.map((r) => visualWidth(fmtPct(r.contributionPercent))))
      const nameW = Math.max(4, avail - pctW - 1)
      const labelW = Math.max(visualWidth(t("usageColCost")), visualWidth(t("usageColQuota")))
      const lines: JSX.Element[] = [
        <text fg={colors().muted} selectable={false}>
          {padEnd(t("usageColModel"), nameW) + " " + padStart(t("usageColPct"), pctW)}
        </text>,
      ]
      for (const r of st.rows) {
        const pct = fmtPct(r.contributionPercent)
        const cost = fmtUsd(r.cost, 4)
        const quota = fmtUsd(r.multiplier > 0 ? st.limit / r.multiplier : 0)
        lines.push(
          <text fg={colors().text} selectable={false}>
            {padEnd(abbrevName(r.name, nameW), nameW) + " " + padStart(pct, pctW)}
          </text>,
          <text fg={colors().muted} selectable={false}>
            {"  " + padEnd(t("usageColCost"), labelW) + "  " + cost}
          </text>,
          <text fg={colors().muted} selectable={false}>
            {"  " + padEnd(t("usageColQuota"), labelW) + "  " + quota}
          </text>,
        )
      }
      return lines
    } catch (e) {
      return [<text fg={colors().error} selectable={false}>{`${t("queryFailed")} ${e}`}</text>]
    }
  }
  const renderUsageBlock = (range: "rolling" | "weekly" | "monthly", label: string, u: { usagePercent: number; resetInSec: number }): JSX.Element => {
    void uiTick()
    const isOpen = detailRanges().has(range)
    // 用 box 包裹整个块（返回单个元素）：避免顶层数组插入导致的 @opentui 幻影空行
    return (
      <box flexDirection="column" gap={0}>
        {renderRow(label, u)}
        <text height={1} fg={colors().muted} selectable={false} onMouseUp={(e) => { e.preventDefault(); toggleDetail(range) }}>
          {isOpen ? t("hideDetails") : t("showDetails")}
        </text>
        {isOpen ? renderModelUsageTable(range) : null}
      </box>
    )
  }

  const renderRow = (label: string, u: { usagePercent: number; resetInSec: number }) => {
    const labelW = visualWidth(label)
    const pad = Math.max(0, 9 - labelW)
    return (
      <text height={1} selectable={false}>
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
      <text selectable={false} onMouseUp={(e) => { e.preventDefault(); setOpen(o => !o) }}>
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
          <text fg={colors().muted} selectable={false}>{sep()}</text>

          <Show when={!configured()}>
            <text fg={colors().warning} selectable={false}>{t("notConfigured")}</text>
            <text fg={colors().muted} selectable={false}>{t("notConfiguredHint")}</text>
          </Show>

          <Show when={configured() && error()} fallback={
            <Show when={configured() && usage()} fallback={
              <Show when={configured()}><text fg={colors().muted} selectable={false}>{t("loading")}</text></Show>
            }>
              {renderUsageBlock("rolling", t("rowRolling"), usage()!.rollingUsage)}
              {renderUsageBlock("weekly", t("rowWeekly"), usage()!.weeklyUsage)}
              {renderUsageBlock("monthly", t("rowMonthly"), usage()!.monthlyUsage)}
              <text selectable={false}>
                <span style={{ fg: colors().muted }}>{t("updatedAt")} </span>
                <span style={{ fg: colors().muted }}>{lastUpdated()}</span>
              </text>
            </Show>
          }>
            <text fg={colors().error} selectable={false}>{error()}</text>
            <text fg={colors().muted} selectable={false}>{t("reconfigureHint")}</text>
          </Show>
        </Show>
      </box>
    </Show>
  )
}