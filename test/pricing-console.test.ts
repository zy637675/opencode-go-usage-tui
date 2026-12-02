import { test, expect } from "bun:test"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { parsePricingHtml } from "../src/pricing.ts"

const html = readFileSync(join(import.meta.dir, "fixtures", "docs-console-models.html"), "utf8")

test("新版 /docs/console/models：解析出大量模型与价格", () => {
  const data = parsePricingHtml(html)
  expect(data.models.length).toBeGreaterThan(50)
  const priced = data.models.filter((m) => m.pricing.input != null)
  expect(priced.length).toBeGreaterThan(50)
})

test("新版无请求限额/月限额：字段为空", () => {
  const data = parsePricingHtml(html)
  const m = data.models.find((x) => x.id === "gpt-6-2-astra")
  expect(m).toBeDefined()
  expect(m!.pricing.input).toBe(8)
  expect(m!.pricing.output).toBe(40)
  expect(m!.limits.fiveHour).toBe(0)
  expect(m!.usageLimit).toBeNull()
  expect(m!.sdk).toBe("@ai-sdk/openai")
})

test("新版分档价格被识别为多变体", () => {
  const data = parsePricingHtml(html)
  const withTiers = data.models.filter((m) => m.variants.length > 1)
  expect(withTiers.length).toBeGreaterThan(0)
})
