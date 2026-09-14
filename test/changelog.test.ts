import { test, expect } from "bun:test"
import { buildChangeLogOptions } from "../src/changelog.ts"

const history = [
  {
    fetchTime: "2026-09-14T10:00:00.000Z",
    summary: { total: 2, added: 1, removed: 0, priceChanges: 1, limitChanges: 0 },
    changes: [
      { type: "added", modelId: "a", modelName: "Model A" },
      {
        type: "pricing",
        modelId: "b",
        modelName: "Model B",
        changes: [{ field: "pricing.input", oldValue: 1, newValue: 2, changeType: "increase" }],
      },
    ],
  },
]

test("变化记录 options 的 value 必须唯一（否则 DialogSelect 滚动回弹）", () => {
  const opts = buildChangeLogOptions(history as never, 50, (x) => x, (f) => f, "empty")
  expect(opts.length).toBe(3)
  const values = opts.map((o) => o.value)
  expect(new Set(values).size).toBe(values.length)
})

test("空历史时给占位项且 value 非空", () => {
  const opts = buildChangeLogOptions([], 50, (x) => x, (f) => f, "empty")
  expect(opts.length).toBe(1)
  expect(opts[0].value).toBeTruthy()
})
