import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { loadConfig } from "./config"

declare const process: { env: Record<string, string | undefined> } | undefined

const PRICING_DIR = process?.env?.OPENCODE_CONFIG_DIR
  || (process?.env?.USERPROFILE ? `${process.env.USERPROFILE}\\.config\\opencode` : "")
  || process?.env?.HOME + "/.config/opencode"
const PRICING_FILE = join(PRICING_DIR, "go-pricing-data.json")

export interface PromoInfo {
  label: string
  multiplier: number | null
  endsAt: string | null
}

export interface ModelPrice {
  id: string
  name: string
  variants: { label: string; pricing: { input: number | null; output: number | null; cachedRead: number | null; cachedWrite: number | null } }[]
  pricing: {
    input: number | null
    output: number | null
    cachedRead: number | null
    cachedWrite: number | null
  }
  limits: {
    fiveHour: number
    weekly: number
    monthly: number
  }
  usageLimit: number | null
  originalUsageLimit: number | null
  promo: PromoInfo | null
  originalLimits: { fiveHour: number; weekly: number; monthly: number } | null
  endpoint: string
  sdk: string
  training: string
  retention: string
}

export interface PricingData {
  fetchTime: string
  models: ModelPrice[]
}

export interface PricingChange {
  type: "added" | "removed" | "pricing" | "limits" | "usageLimit"
  modelId: string
  modelName: string
  changes?: { field: string; oldValue: string | number | null; newValue: string | number | null; changeType: string }[]
  newValue?: ModelPrice
  oldValue?: ModelPrice
}

export interface PricingCompareResult {
  hasChanges: boolean
  changes: PricingChange[]
  summary: { total: number; added: number; removed: number; priceChanges: number; limitChanges: number }
}

export interface PricingStore {
  lastFetch: string
  current: PricingData
  previous: PricingData | null
  history: { fetchTime: string; changes: PricingChange[]; summary: PricingCompareResult["summary"] }[]
}

function cleanText(html: string): string {
  return html
    // 官方用 <del> 标示被替换的旧值、<small> 标示促销/说明小字——二者都不属于当前值；
    // <br> 是模型名/数值的换行分隔（如名称与 "4x · Ends Sep 20"）。若不处理，
    // 名称会被拼接成 "DeepSeek V4.1 Flash4x · Ends Sep 20" 而无法与价格表匹配
    // （展开详情时 TUI 崩溃），数值也会被拼成 650026000 等错误值。
    .replace(/<(del|s|strike)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<small[^>]*>[\s\S]*?<\/small>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()
}

const MONTH_NUM: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 }

// 促销文案的英文日期改为数字（Ends Sep 20 → End 9.20），一眼可读
function normalizePromoText(s: string): string {
  return s
    .replace(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})\b/gi, (_, mon: string, day: string) => `${MONTH_NUM[mon.toLowerCase()]}.${day}`)
    .replace(/\bEnds\b/gi, "End")
}

function parsePrice(str: string): number | null {
  const s = (str || "").trim()
  if (!s || /^(-|null|n\/a|—|–)$/i.test(s)) return null
  // 容错：去掉货币符号/单位/文字，取第一个数值（支持 US$2.00、$0.15 /MTok、区间 0.15-0.30、千分位）
  const m = s.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/)
  if (!m) return null
  const num = parseFloat(m[0])
  return isNaN(num) ? null : num
}

function parseCount(str: string): number {
  const s = (str || "").replace(/[,\s]/g, "")
  if (!s || s === "-" || s === "—" || s === "–") return 0
  const m = s.match(/^([\d.]+)k$/i)
  if (m) return Math.round(parseFloat(m[1]) * 1000)
  const num = parseInt(s, 10)
  return isNaN(num) ? 0 : num
}

function normalizeName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "")
}

function generateId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function extractTables(html: string): string[] {
  const tables: string[] = []
  const re = /<table[^>]*>([\s\S]*?)<\/table>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(html)) !== null) tables.push(m[1])
  return tables
}

function extractRows(tableHtml: string): string[][] {
  const rows: string[][] = []
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi
  let rm: RegExpExecArray | null
  while ((rm = rowRe.exec(tableHtml)) !== null) {
    const cells: string[] = []
    const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi
    let cm: RegExpExecArray | null
    while ((cm = cellRe.exec(rm[1])) !== null) cells.push(cleanText(cm[1]))
    if (cells.length > 0) rows.push(cells)
  }
  return rows
}

interface RichCell { text: string; original: string | null; note: string | null }

// 官方用 <del> 标原值、<small> 标促销备注；text 保持与 cleanText 一致（剥离两者）
function parseCell(html: string): RichCell {
  const om = html.match(/<(?:del|s|strike)[^>]*>([\s\S]*?)<\/(?:del|s|strike)>/i)
  const nm = html.match(/<small[^>]*>([\s\S]*?)<\/small>/i)
  return {
    text: cleanText(html),
    original: om ? cleanText(om[1]) : null,
    note: nm ? cleanText(nm[1]) : null,
  }
}

function extractRichRows(tableHtml: string): RichCell[][] {
  const rows: RichCell[][] = []
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi
  let rm: RegExpExecArray | null
  while ((rm = rowRe.exec(tableHtml)) !== null) {
    const cells: RichCell[] = []
    const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi
    let cm: RegExpExecArray | null
    while ((cm = cellRe.exec(rm[1])) !== null) cells.push(parseCell(cm[1]))
    if (cells.length > 0) rows.push(cells)
  }
  return rows
}

// 取表格首行（表头）拼成小写文本，用于按内容识别表类型（官方可能增删前置表，不能依赖下标）
function tableHeaderText(tableHtml: string): string {
  const m = tableHtml.match(/<tr[^>]*>([\s\S]*?)<\/tr>/i)
  if (!m) return ""
  const cells: string[] = []
  const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi
  let cm: RegExpExecArray | null
  while ((cm = cellRe.exec(m[1])) !== null) cells.push(cleanText(cm[1]))
  return cells.join(" ").toLowerCase()
}

// 归一化表头标签：小写去非字母数字，便于按关键词匹配列
function normLabel(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "")
}

// 返回首个「包含全部关键词」的表头列号；无则 -1
function findCol(headers: string[], must: string[]): number {
  return headers.findIndex((h) => must.every((k) => h.includes(k)))
}

// 依次尝试多组关键词（中英兜底），返回首个命中的列号
function findColAny(headers: string[], groups: string[][]): number {
  for (const must of groups) {
    const i = findCol(headers, must)
    if (i >= 0) return i
  }
  return -1
}

function extractLinks(html: string): string[] {
  const links: string[] = []
  const re = /<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(html)) !== null) {
    const href = m[1]
    if (href.startsWith("http") || href.startsWith("/")) links.push(href)
  }
  return links
}

export type PricingErrorKind = "network" | "http" | "format"

// 错误分类：区分网络失败 / HTTP 失败 / 官方页面结构变更
export class PricingError extends Error {
  kind: PricingErrorKind
  constructor(kind: PricingErrorKind, message: string) {
    super(message)
    this.kind = kind
    this.name = "PricingError"
  }
}

// 纯解析函数：HTML → 模型数据（便于单元测试/快照回归）
export function parsePricingHtml(html: string): PricingData {
  const tables = extractTables(html)
  if (tables.length < 2) throw new PricingError("format", "Required tables not found")

  // 按表头内容识别目标表（中英兜底）。官方 2026-12 改版后：
  // - 价格表（Model|Input|Output|Cached Read|Cached Write）是模型/价格的权威来源
  // - 请求限额表与保留表已从页面移除，故均为可选
  const priceTable = tables.find((t) => {
    const h = tableHeaderText(t)
    return (h.includes("input") && h.includes("output") && h.includes("cached")) || (h.includes("输入") && h.includes("输出"))
  })
  const endpointTable = tables.find((t) => {
    const h = tableHeaderText(t)
    return h.includes("endpoint") || h.includes("model id") || h.includes("端点")
  })
  const limitTable = tables.find((t) => {
    const h = tableHeaderText(t)
    return h.includes("requests per") || (h.includes("hour") && h.includes("week")) || (h.includes("小时") && h.includes("周"))
  })
  const retentionTable = tables.find((t) => {
    const h = tableHeaderText(t)
    return (h.includes("training") && h.includes("retention")) || h.includes("保留")
  })
  if (!priceTable) throw new PricingError("format", "price table not found")

  const priceRows = extractRichRows(priceTable)
  const limitRows = limitTable ? extractRichRows(limitTable) : []
  const endpointRows = endpointTable ? extractRows(endpointTable) : []
  const retentionRows = retentionTable ? extractRows(retentionTable) : []

  // 表头 → 列号映射（按列名定位，免疫列顺序变化/插列/改列名）
  const ph = (priceRows[0] ?? []).map((c) => normLabel(c.text))
  const lh = (limitRows[0] ?? []).map((c) => normLabel(c.text))
  const pNameIdx = findColAny(ph, [["model"], ["模型"]])
  const pName = pNameIdx >= 0 ? pNameIdx : 0
  const pInput = findColAny(ph, [["input"], ["输入"]])
  const pOutput = findColAny(ph, [["output"], ["输出"]])
  const pRead = findColAny(ph, [["cached", "read"], ["缓存", "读"], ["read"]])
  const pWrite = findColAny(ph, [["cached", "write"], ["缓存", "写"], ["write"]])
  const pCap = findColAny(ph, [["usage"], ["monthlylimit"], ["limit"], ["限额"]])
  const lNameIdx = findColAny(lh, [["model"], ["模型"]])
  const lName = lNameIdx >= 0 ? lNameIdx : 0
  const l5Raw = findColAny(lh, [["5"]])
  const l5 = l5Raw >= 0 ? l5Raw : 1
  const lWeekRaw = findColAny(lh, [["week"], ["周"]])
  const lWeek = lWeekRaw >= 0 ? lWeekRaw : 2
  const lMonthRaw = findColAny(lh, [["month"], ["月"]])
  const lMonth = lMonthRaw >= 0 ? lMonthRaw : 3
  if (pInput < 0 || pOutput < 0) throw new PricingError("format", "price columns not found")

  const limitMap = new Map<string, RichCell[]>()
  for (const row of limitRows.slice(1)) {
    if (row.length > lName) limitMap.set(normalizeName(row[lName].text), row)
  }
  const endpointMap = new Map<string, string[]>()
  for (const row of endpointRows.slice(1)) {
    if (row.length >= 4) endpointMap.set(normalizeName(row[0]), row)
  }
  const retentionMap = new Map<string, string[]>()
  for (const row of retentionRows.slice(1)) {
    if (row.length >= 3) retentionMap.set(normalizeName(row[0]), row)
  }

  // 解析价格行：按基名分组保留变体（价格信息）
  interface RawRow { baseName: string; variant: string; row: RichCell[] }
  const priceGroupMap = new Map<string, RawRow[]>()
  const priceMaxCol = Math.max(pName, pInput, pOutput, pRead, pWrite)
  for (const row of priceRows.slice(1)) {
    if (row.length <= priceMaxCol) continue
    const rawName = row[pName].text
    const m = rawName.match(/^(.*?)\s*[（(]\s*([^（()]*?)\s*[)）]\s*$/)
    const baseName = m ? m[1].trim() : rawName.trim()
    const variant = m ? m[2].trim() : ""
    const key = normalizeName(baseName)
    if (!priceGroupMap.has(key)) priceGroupMap.set(key, [])
    priceGroupMap.get(key)!.push({ baseName, variant, row })
  }

  // 构建模型列表：有请求限额表（旧结构）时以其为来源，否则以价格表分组为来源（新结构）
  const modelMap = new Map<string, ModelPrice>()
  const useLimitSource = limitRows.length > 1
  const sources: { key: string; name: string; group: RawRow[] | undefined; limitRow: RichCell[] | null }[] = []
  if (useLimitSource) {
    for (const row of limitRows.slice(1)) {
      if (row.length <= Math.max(lName, l5, lWeek, lMonth)) continue
      const nm = row[lName].text
      const key = normalizeName(nm)
      sources.push({ key, name: nm, group: priceGroupMap.get(key), limitRow: row })
    }
  } else {
    for (const [key, group] of priceGroupMap) {
      if (group.length === 0) continue
      sources.push({ key, name: group[0].baseName, group, limitRow: null })
    }
  }

  for (const src of sources) {
    const { key, name, group, limitRow } = src
    const id = generateId(name)
    const endpointRow = endpointMap.get(key)
    const retentionRow = retentionMap.get(key)

    const variants = (group ?? []).map((g) => ({
      label: g.variant || "default",
      pricing: {
        input: parsePrice(g.row[pInput].text),
        output: parsePrice(g.row[pOutput].text),
        cachedRead: pRead >= 0 ? parsePrice(g.row[pRead].text) : null,
        cachedWrite: pWrite >= 0 ? parsePrice(g.row[pWrite].text) : null,
      },
    }))

    const allInputs = variants.map((v) => v.pricing.input).filter((v): v is number => v !== null)
    const allOutputs = variants.map((v) => v.pricing.output).filter((v): v is number => v !== null)
    const allReads = variants.map((v) => v.pricing.cachedRead).filter((v): v is number => v !== null)
    const allWrites = variants.map((v) => v.pricing.cachedWrite).filter((v): v is number => v !== null)

    const note = limitRow ? limitRow[lName].note : null
    const mulM = note ? note.match(/^\s*(\d+(?:\.\d+)?)\s*[x×]/i) : null
    const endM = note ? note.match(/(?:ends?|until|至|止)\s*(.+)$/i) : null
    const promo: PromoInfo | null = note
      ? { label: normalizePromoText(note), multiplier: mulM ? Number(mulM[1]) : null, endsAt: endM ? normalizePromoText(endM[1].trim()) : null }
      : null
    const hasOrig = limitRow ? (limitRow[l5].original || limitRow[lWeek].original || limitRow[lMonth].original) : null
    const originalLimits = limitRow && hasOrig
      ? {
          fiveHour: parseCount(limitRow[l5].original ?? ""),
          weekly: parseCount(limitRow[lWeek].original ?? ""),
          monthly: parseCount(limitRow[lMonth].original ?? ""),
        }
      : null

    const model: ModelPrice = {
      id,
      name,
      variants,
      pricing: {
        input: variants.length === 1 ? variants[0].pricing.input : (allInputs.length ? Math.min(...allInputs) : null),
        output: variants.length === 1 ? variants[0].pricing.output : (allOutputs.length ? Math.min(...allOutputs) : null),
        cachedRead: variants.length === 1 ? variants[0].pricing.cachedRead : (allReads.length ? Math.min(...allReads) : null),
        cachedWrite: variants.length === 1 ? variants[0].pricing.cachedWrite : (allWrites.length ? Math.min(...allWrites) : null),
      },
      limits: limitRow
        ? { fiveHour: parseCount(limitRow[l5].text), weekly: parseCount(limitRow[lWeek].text), monthly: parseCount(limitRow[lMonth].text) }
        : { fiveHour: 0, weekly: 0, monthly: 0 },
      usageLimit: group && pCap >= 0 && group[0].row.length > pCap ? parsePrice(group[0].row[pCap].text) : null,
      originalUsageLimit: group && pCap >= 0 && group[0].row.length > pCap ? parsePrice(group[0].row[pCap].original ?? "") : null,
      promo,
      originalLimits,
      endpoint: endpointRow ? (extractLinks(endpointRow.join(" "))[0] || "") : "",
      sdk: endpointRow ? (endpointRow[3] || "") : "",
      training: retentionRow ? (retentionRow[1] || "") : "",
      retention: retentionRow ? (retentionRow[2] || "") : "",
    }

    if (modelMap.has(key)) {
      const existing = modelMap.get(key)!
      const merged = new Map(existing.variants.map((v) => [v.label, v]))
      for (const v of model.variants) if (!merged.has(v.label)) merged.set(v.label, v)
      const mv = [...merged.values()]
      existing.variants = mv
      if (mv.length === 1) existing.pricing = mv[0].pricing
      modelMap.set(key, existing)
    } else {
      modelMap.set(key, model)
    }
  }
  const models = [...modelMap.values()]
  // 合理性校验：解析出 0 个模型视为结构变更（保留上次数据，不覆盖）
  if (models.length === 0) throw new PricingError("format", "no models parsed")

  return { fetchTime: new Date().toISOString(), models }
}

// ── 官方模型清单 API（公开、无需登录）──────────────────────────
// GET https://opencode.ai/inference/go/v1/models 返回全部模型：cost（价格）、
// go.monthly_usage（各套餐月额度）、go.training/zdr、api（endpoint/sdk）。
// 官方已不再直出「每模型请求限额」，故这里不派生 5h/周/月请求数（limits 置 0）。
const MODELS_API = "https://opencode.ai/inference/go/v1/models"

interface GoModelItem {
  id: string
  name?: string
  type?: string
  cost?: { text?: { input?: { price?: number; cache?: { read?: number; write?: number } }; output?: { price?: number } } }
  api?: Record<string, { base_url?: string; sdk?: { aisdk?: string } }>
  go?: { monthly_usage?: Record<string, number>; training?: boolean; zdr?: boolean }
}

// 纯解析：models API 的 JSON → PricingData（便于单测）
export function parseModelsJson(raw: string): PricingData {
  let j: { data?: GoModelItem[] }
  try { j = JSON.parse(raw) } catch { throw new PricingError("format", "invalid json") }
  const data = j?.data
  if (!Array.isArray(data) || data.length === 0) throw new PricingError("format", "no models in API")
  const models: ModelPrice[] = []
  for (const it of data) {
    if (!it || !it.id) continue
    const text = it.cost?.text
    const input = text?.input?.price ?? null
    const output = text?.output?.price ?? null
    const cachedRead = text?.input?.cache?.read ?? null
    const cachedWrite = text?.input?.cache?.write ?? null
    const apiEntry = it.api ? Object.values(it.api)[0] : undefined
    const name = it.name || it.id
    const usage = it.go?.monthly_usage?.go
    models.push({
      id: generateId(it.id),
      name,
      variants: [{ label: "default", pricing: { input, output, cachedRead, cachedWrite } }],
      pricing: { input, output, cachedRead, cachedWrite },
      limits: { fiveHour: 0, weekly: 0, monthly: 0 },
      usageLimit: typeof usage === "number" ? usage : null,
      originalUsageLimit: null,
      promo: null,
      originalLimits: null,
      endpoint: apiEntry?.base_url || "",
      sdk: apiEntry?.sdk?.aisdk || "",
      training: it.go?.training === true ? "Yes" : it.go?.training === false ? "No" : "",
      retention: it.go?.zdr === true ? "ZDR" : "",
    })
  }
  if (models.length === 0) throw new PricingError("format", "no models parsed")
  return { fetchTime: new Date().toISOString(), models }
}

export async function fetchPricing(): Promise<PricingData> {
  let res: Response
  try {
    res = await fetch(MODELS_API, {
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "accept": "application/json",
      },
      signal: AbortSignal.timeout(15000),
    })
  } catch (e) {
    throw new PricingError("network", `network: ${e instanceof Error ? e.message : String(e)}`)
  }
  if (!res.ok) throw new PricingError("http", `HTTP ${res.status}`)
  const text = await res.text()
  try {
    return parseModelsJson(text)
  } catch (e) {
    // 结构变更时归档原始响应，便于排查/更新解析
    if (e instanceof PricingError && e.kind === "format") {
      try { writeFileSync(join(PRICING_DIR, "go-pricing-last.json"), text, "utf8") } catch { /* 忽略 */ }
    }
    throw e
  }
}

export function comparePricing(oldData: PricingData | null, newData: PricingData): PricingCompareResult {
  const changes: PricingChange[] = []
  if (!oldData || oldData.models.length === 0) {
    return {
      hasChanges: true,
      changes: newData.models.map((m) => ({ type: "added", modelId: m.id, modelName: m.name, newValue: m })),
      summary: { total: newData.models.length, added: newData.models.length, removed: 0, priceChanges: 0, limitChanges: 0 },
    }
  }

  const oldIndex = new Map(oldData.models.map((m) => [m.id, m]))
  for (const newModel of newData.models) {
    const oldModel = oldIndex.get(newModel.id)
    if (!oldModel) {
      changes.push({ type: "added", modelId: newModel.id, modelName: newModel.name, newValue: newModel })
      continue
    }
    const priceChanges: PricingChange["changes"] = []
    const limitChanges: PricingChange["changes"] = []
    for (const field of ["input", "output", "cachedRead", "cachedWrite"] as const) {
      if (oldModel.pricing[field] !== newModel.pricing[field]) {
        priceChanges.push({
          field: `pricing.${field}`,
          oldValue: oldModel.pricing[field],
          newValue: newModel.pricing[field],
          changeType: changeType(oldModel.pricing[field], newModel.pricing[field]),
        })
      }
    }
    if (priceChanges.length > 0) {
      changes.push({ type: "pricing", modelId: newModel.id, modelName: newModel.name, changes: priceChanges })
    }
    for (const field of ["fiveHour", "weekly", "monthly"] as const) {
      if (oldModel.limits[field] !== newModel.limits[field]) {
        limitChanges.push({
          field: `limits.${field}`,
          oldValue: oldModel.limits[field],
          newValue: newModel.limits[field],
          changeType: changeType(oldModel.limits[field], newModel.limits[field]),
        })
      }
    }
    if (limitChanges.length > 0) {
      changes.push({ type: "limits", modelId: newModel.id, modelName: newModel.name, changes: limitChanges })
    }
    if (oldModel.usageLimit !== newModel.usageLimit) {
      changes.push({
        type: "usageLimit",
        modelId: newModel.id,
        modelName: newModel.name,
        changes: [{
          field: "usageLimit",
          oldValue: oldModel.usageLimit,
          newValue: newModel.usageLimit,
          changeType: changeType(oldModel.usageLimit, newModel.usageLimit),
        }],
      })
    }
    oldIndex.delete(newModel.id)
  }
  for (const [id, oldModel] of oldIndex) {
    changes.push({ type: "removed", modelId: id, modelName: oldModel.name, oldValue: oldModel })
  }

  const summary = { total: changes.length, added: 0, removed: 0, priceChanges: 0, limitChanges: 0 }
  for (const c of changes) {
    if (c.type === "added") summary.added++
    else if (c.type === "removed") summary.removed++
    else if (c.type === "pricing") summary.priceChanges++
    else if (c.type === "limits" || c.type === "usageLimit") summary.limitChanges++
  }
  return { hasChanges: changes.length > 0, changes, summary }
}

function changeType(oldVal: number | null, newVal: number | null): string {
  if (oldVal === null && newVal !== null) return "added"
  if (oldVal !== null && newVal === null) return "removed"
  if (newVal !== null && oldVal !== null && newVal > oldVal) return "increase"
  if (newVal !== null && oldVal !== null && newVal < oldVal) return "decrease"
  return "unchanged"
}

export function loadPricingStore(): PricingStore {
  try {
    const data = JSON.parse(readFileSync(PRICING_FILE, "utf8")) as PricingStore
    if (data && Array.isArray(data.current?.models)) return data
  } catch { /* 无存储或损坏 */ }
  return { lastFetch: "", current: { fetchTime: "", models: [] }, previous: null, history: [] }
}

export function savePricingStore(store: PricingStore): void {
  try {
    mkdirSync(dirname(PRICING_FILE), { recursive: true })
    writeFileSync(PRICING_FILE, JSON.stringify(store, null, 2), "utf8")
  } catch { /* 写入失败忽略 */ }
}

export function updatePricingStore(newData: PricingData): PricingStore {
  const store = loadPricingStore()
  const compare = comparePricing(store.current.models.length > 0 ? store.current : null, newData)
  const prev = store.current
  // 仅记录"有变化"的抓取，避免无变化条目占用历史槽位、把真实变化挤掉
  const history = compare.changes.length > 0
    ? [{ fetchTime: newData.fetchTime, changes: compare.changes, summary: compare.summary }, ...store.history]
        .slice(0, Math.max(1, loadConfig().historyLimit || 50))
    : store.history
  const newStore: PricingStore = {
    lastFetch: newData.fetchTime,
    current: newData,
    previous: prev.models.length > 0 ? prev : null,
    history,
  }
  savePricingStore(newStore)
  return newStore
}

export { PRICING_FILE }