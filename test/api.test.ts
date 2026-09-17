import { test, expect } from "bun:test"
import { parseGoStatus } from "../src/api.ts"

const SAMPLE = JSON.stringify({
  subscriberUserId: "acc_x",
  useBalance: false,
  access: {
    startsAt: "2026-09-17T03:44:51.000Z",
    endsAt: "2026-10-17T03:44:51.000Z",
    meters: {
      fiveHour: { startsAt: "2026-09-17T03:53:26.000Z", resetsAt: "2099-01-01T00:00:00.000Z", limitMicroCents: "1200000000", usedMicroCents: "76402972" },
      week: { resetsAt: "2099-01-01T00:00:00.000Z", limitMicroCents: "3000000000", usedMicroCents: "600000000" },
      month: { resetsAt: "2099-01-01T00:00:00.000Z", limitMicroCents: "6000000000", usedMicroCents: "1500000000" },
    },
  },
})

test("parseGoStatus 由 meters 计算用量百分比与重置秒数", () => {
  const u = parseGoStatus(SAMPLE)
  expect(u).toBeDefined()
  expect(u!.rollingUsage.usagePercent).toBeCloseTo(6.4, 1)
  expect(u!.weeklyUsage.usagePercent).toBe(20)
  expect(u!.monthlyUsage.usagePercent).toBe(25)
  expect(u!.rollingUsage.resetInSec).toBeGreaterThan(0)
})

test("parseGoStatus 无效输入返回 null", () => {
  expect(parseGoStatus("not json")).toBeNull()
  expect(parseGoStatus("{}")).toBeNull()
  expect(parseGoStatus(JSON.stringify({ access: { meters: {} } }))).toBeNull()
})
