// 解析层快照回归测试：用保存的官方页面 HTML 验证解析结果
// 官方改版导致解析失效时，运行 `bun test` 即可快速定位
import { test, expect } from "bun:test"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { parsePricingHtml } from "../src/pricing.ts"

const html = readFileSync(join(import.meta.dir, "fixtures", "docs-go.html"), "utf8")

test("解析 docs 页得到模型列表（数量与关键字段）", () => {
  const data = parsePricingHtml(html)
  expect(data.models.length).toBeGreaterThan(5)
  for (const m of data.models) {
    expect(m.id).toBeTruthy()
    expect(m.name).toBeTruthy()
    expect(m.limits.fiveHour).toBeGreaterThanOrEqual(0)
  }
})

test("已知模型被正确解析（价格/限额/月上限）", () => {
  const data = parsePricingHtml(html)
  const v41 = data.models.find((m) => m.id === "deepseek-v4-1-flash")
  expect(v41).toBeDefined()
  expect(v41!.pricing.input).toBeGreaterThan(0)
  expect(v41!.limits.fiveHour).toBeGreaterThan(0)
  expect(v41!.usageLimit).toBeGreaterThan(0)
})

test("表头驱动列映射：打乱/重排也能识别关键列", () => {
  // 用当前 fixture 保证价格表能识别出 input/output 列
  const data = parsePricingHtml(html)
  const withPrices = data.models.filter((m) => m.pricing.input != null && m.pricing.output != null)
  expect(withPrices.length).toBeGreaterThan(3)
})

// 回归：限额表用 <br>/<small> 给模型名挂促销文案（如 "4x · Ends Sep 20"），
// 用 <del>旧值</del> 标示原限额。若 cleanText 不处理这些标签，模型名会被
// 拼成 "DeepSeek V4.1 Flash4x · Ends Sep 20" 而与价格表失配（variants 为空，
// 展开详情时 TUI 崩溃），数值也会被拼成 650026000。
test("限额表促销标注（<del>/<br>/<small>）不污染模型名与数值", () => {
  const data = parsePricingHtml(html)
  const m = data.models.find((x) => x.id === "deepseek-v4-1-flash")
  expect(m).toBeDefined()
  expect(m!.name).not.toContain("Ends")
  expect(m!.name).not.toContain("4x")
  expect(m!.variants.length).toBeGreaterThan(0)
  expect(m!.limits.fiveHour).toBe(26000)
  expect(m!.limits.weekly).toBe(65000)
  expect(m!.limits.monthly).toBe(130000)
  expect(m!.usageLimit).toBe(60)
})

test("限时翻倍促销：解析倍数/截止与各档原值", () => {
  const data = parsePricingHtml(html)
  const m = data.models.find((x) => x.id === "deepseek-v4-1-flash")!
  expect(m).toBeDefined()
  expect(m.promo?.multiplier).toBe(4)
  expect(m.promo?.label).toContain("9.20")
  expect(m.promo?.label).not.toContain("Sep")
  expect(m.promo?.endsAt).toBe("9.20")
  expect(m.originalLimits?.fiveHour).toBe(6500)
  expect(m.limits.fiveHour).toBe(26000)
  expect(m.originalUsageLimit).toBe(15)
  expect(m.usageLimit).toBe(60)
  expect(m.variants.length).toBe(2)
})

test("无促销模型 promo 为 null", () => {
  const data = parsePricingHtml(html)
  const m = data.models.find((x) => x.id === "deepseek-v4-pro")!
  expect(m.promo).toBeNull()
  expect(m.originalLimits).toBeNull()
  expect(m.originalUsageLimit).toBeNull()
})
