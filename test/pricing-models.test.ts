import { test, expect } from "bun:test"
import { parseModelsJson } from "../src/pricing.ts"

const SAMPLE = JSON.stringify({
  object: "list",
  data: [
    {
      id: "deepseek-v4.1-flash",
      name: "DeepSeek V4.1 Flash",
      type: "chat",
      cost: { text: { input: { price: 0.15, cache: { read: 0.003 } }, output: { price: 0.6 } } },
      api: { "chat-completions": { base_url: "https://opencode.ai/inference/go/openai/v1", sdk: { aisdk: "@ai-sdk/openai-compatible" } } },
      go: { monthly_usage: { go: 100, "go-plus": 200, "go-teams": 105 }, training: false, zdr: true },
    },
    {
      id: "some-free-model",
      name: "Free Model",
      cost: { text: { input: { price: 0 }, output: { price: 0 } } },
      go: { monthly_usage: {}, training: true, zdr: false },
    },
  ],
})

test("parseModelsJson：模型/价格/月额度/SDK/训练", () => {
  const d = parseModelsJson(SAMPLE)
  expect(d.models.length).toBe(2)
  const m = d.models.find((x) => x.id === "deepseek-v4-1-flash")!
  expect(m).toBeDefined()
  expect(m.name).toBe("DeepSeek V4.1 Flash")
  expect(m.pricing.input).toBe(0.15)
  expect(m.pricing.output).toBe(0.6)
  expect(m.pricing.cachedRead).toBe(0.003)
  expect(m.usageLimit).toBe(100) // go.monthly_usage.go
  expect(m.limits.fiveHour).toBe(0) // B 方案不派生请求数
  expect(m.sdk).toBe("@ai-sdk/openai-compatible")
  expect(m.endpoint).toContain("/inference/go/")
  expect(m.training).toBe("No")
  expect(m.retention).toBe("ZDR")
})

test("parseModelsJson：无 monthly_usage 时 usageLimit 为 null", () => {
  const d = parseModelsJson(SAMPLE)
  const f = d.models.find((x) => x.id === "some-free-model")!
  expect(f.usageLimit).toBeNull()
})

test("parseModelsJson：无效输入抛 format", () => {
  expect(() => parseModelsJson("{}")).toThrow()
})
