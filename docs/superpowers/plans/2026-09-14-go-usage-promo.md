# 限额表限时翻倍（促销）信息展示 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在模型限额面板中展示官方限时翻倍促销：折叠行用紧凑标注（如 `4x$60`），展开详情显示促销标签与各档「原值→促销值」对比。

**Architecture:** 解析层把每个表格单元格解析为结构 `{ text, original, note }`（原值取 `<del>`，备注取 `<small>`），据此在 `ModelPrice` 上补充 `promo` / `originalLimits` / `originalUsageLimit` 字段；UI 层（`PricePanel`）只在有促销时渲染这些信息，无促销时行为与现状完全一致。

**Tech Stack:** TypeScript、SolidJS + `@opentui/solid`、esbuild、bun test。设计依据：`docs/superpowers/specs/2026-09-14-go-usage-promo-design.md`。

## Global Constraints

- 模型名必须继续剥离 `<small>`/`<del>`（`parseCell().text` 等价于现有 `cleanText`），**不得回归** `variants=[]` 崩溃。
- 新增字段一律可空（`null`），兼容已保存的 `go-pricing-data.json` 旧数据。
- `comparePricing` 的变化检测语义不变；促销字段不参与对比。
- 中英双语：新增 i18n key 必须同时写入 `ZH_T` 与 `EN_T`（`Translation` 类型要求二者键一致）。
- 所有新代码不得新增 TypeScript 类型错误；构建命令 `bun run build`，测试命令 `bun test`。

---

### Task 0: 提交上一轮崩溃修复（整理工作区）

**Files:**
- Modify: `src/pricing.ts`（cleanText 语义化，已改）
- Modify: `src/panels/PricePanel.tsx`（variants 空防御，已改）
- Modify: `test/pricing.test.ts`、`test/fixtures/docs-go.html`（已改）
- Modify: `dist/tui.js`（已构建）

**Interfaces:**
- Consumes: 无
- Produces: 干净基线，后续任务的 diff 只含促销功能

- [ ] **Step 1: 确认改动内容**

Run: `git status --short && git diff --stat`
Expected: 仅上述 5 个文件变更，且为已完成的崩溃修复。

- [ ] **Step 2: 运行现有测试确认基线绿**

Run: `bun test`
Expected: `4 pass 0 fail`

- [ ] **Step 3: 提交**

```bash
git add src/pricing.ts src/panels/PricePanel.tsx test/pricing.test.ts test/fixtures/docs-go.html dist/tui.js
git commit -m "fix: 解析促销标注(<del>/<small>/<br>)防TUI崩溃; 详情空档位优雅降级"
```

---

### Task 1: 解析层 — 结构化单元格与促销字段

**Files:**
- Modify: `src/pricing.ts`
- Test: `test/pricing.test.ts`

**Interfaces:**
- Consumes: 现有 `cleanText`、`extractRows`、`parsePrice`、`parseCount`、`normalizeName`
- Produces:
  - `export interface PromoInfo { label: string; multiplier: number | null; endsAt: string | null }`
  - `ModelPrice` 新增：`promo: PromoInfo | null`、`originalLimits: { fiveHour: number; weekly: number; monthly: number } | null`、`originalUsageLimit: number | null`
  - 内部函数 `parseCell(html): { text; original; note }`、`extractRichRows(tableHtml): RichCell[][]`

- [ ] **Step 1: 写失败测试**

在 `test/pricing.test.ts` 末尾追加：

```ts
test("限时翻倍促销：解析倍数/截止与各档原值", () => {
  const data = parsePricingHtml(html)
  const m = data.models.find((x) => x.id === "deepseek-v4-1-flash")!
  expect(m).toBeDefined()
  expect(m.promo?.multiplier).toBe(4)
  expect(m.promo?.label).toContain("Sep 20")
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
```

- [ ] **Step 2: 运行测试确认失败**

Run: `bun test`
Expected: FAIL（`m.promo` 为 `undefined` / 类型缺失；测试报错或断言失败）

- [ ] **Step 3: 数据模型扩展**

在 `src/pricing.ts` 的 `ModelPrice` 定义前加入，并在 `ModelPrice` 内追加三个字段：

```ts
export interface PromoInfo {
  label: string
  multiplier: number | null
  endsAt: string | null
}
```

`ModelPrice` 追加：

```ts
  promo: PromoInfo | null
  originalLimits: { fiveHour: number; weekly: number; monthly: number } | null
  originalUsageLimit: number | null
```

- [ ] **Step 4: 结构化单元格解析**

在 `extractRows` 之后新增：

```ts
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
```

- [ ] **Step 5: 接入解析流程**

在 `parsePricingHtml` 中：

1. 价格表与限额表改用富行，端点/保留表保持原样：

```ts
  const priceRows = extractRichRows(priceTable)
  const limitRows = extractRichRows(limitTable)
  const endpointRows = extractRows(endpointTable)
  const retentionRows = extractRows(retentionTable)
```

2. 表头与列映射改为取 `.text`：

```ts
  const ph = (priceRows[0] ?? []).map((c) => normLabel(c.text))
  const lh = (limitRows[0] ?? []).map((c) => normLabel(c.text))
```

3. `limitMap` 取值改为 `.text`（类型变为 `Map<string, RichCell[]>`）：

```ts
  const limitMap = new Map<string, RichCell[]>()
  for (const row of limitRows.slice(1)) {
    if (row.length > lName) limitMap.set(normalizeName(row[lName].text), row)
  }
```

4. `RawRow.row` 类型改为 `RichCell[]`，价格行名取 `.text`：

```ts
  interface RawRow { baseName: string; variant: string; row: RichCell[] }
```

```ts
    const rawName = row[pName].text
```

5. 变体价格取 `.text`：

```ts
      pricing: {
        input: parsePrice(g.row[pInput].text),
        output: parsePrice(g.row[pOutput].text),
        cachedRead: pRead >= 0 ? parsePrice(g.row[pRead].text) : null,
        cachedWrite: pWrite >= 0 ? parsePrice(g.row[pWrite].text) : null,
      },
```

6. 模型构建循环：名称与限额取 `.text`，并提取促销与原值：

```ts
    const name = row[lName].text
```

```ts
      limits: {
        fiveHour: parseCount(row[l5].text),
        weekly: parseCount(row[lWeek].text),
        monthly: parseCount(row[lMonth].text),
      },
```

在 `usageLimit` 定义处替换为（新增原值）：

```ts
      usageLimit: group && pCap >= 0 && group[0].row.length > pCap ? parsePrice(group[0].row[pCap].text) : null,
      originalUsageLimit: group && pCap >= 0 && group[0].row.length > pCap ? parsePrice(group[0].row[pCap].original ?? "") : null,
```

在 `usageLimit` 之后、`endpoint` 之前插入 `promo` 与 `originalLimits` 的计算（放在 `const model: ModelPrice = {` 之前）：

```ts
    const note = row[lName].note
    const mulM = note ? note.match(/^\s*(\d+(?:\.\d+)?)\s*[x×]/i) : null
    const endM = note ? note.match(/(?:ends?|until|至|止)\s*(.+)$/i) : null
    const promo: PromoInfo | null = note
      ? { label: note, multiplier: mulM ? Number(mulM[1]) : null, endsAt: endM ? endM[1].trim() : null }
      : null
    const hasOrig = row[l5].original || row[lWeek].original || row[lMonth].original
    const originalLimits = hasOrig
      ? {
          fiveHour: parseCount(row[l5].original ?? ""),
          weekly: parseCount(row[lWeek].original ?? ""),
          monthly: parseCount(row[lMonth].original ?? ""),
        }
      : null
```

并在 `const model: ModelPrice = { ... }` 对象内加入：

```ts
      promo,
      originalLimits,
```

- [ ] **Step 6: 运行测试确认通过**

Run: `bun test`
Expected: PASS（全部 6 个测试）

- [ ] **Step 7: 提交**

```bash
git add src/pricing.ts test/pricing.test.ts
git commit -m "feat: 解析限时翻倍促销(倍数/截止/原值)并结构化到模型数据"
```

---

### Task 2: UI — 折叠行标注与详情促销展示

**Files:**
- Modify: `src/i18n.ts`
- Modify: `src/panels/PricePanel.tsx`

**Interfaces:**
- Consumes: Task 1 的 `ModelPrice.promo`、`ModelPrice.originalLimits`、`ModelPrice.originalUsageLimit`
- Produces: 面板渲染（无对外接口）

- [ ] **Step 1: 新增 i18n 文案**

在 `src/i18n.ts` 的 `ZH_T` 中 `priceUsage` 行后加入：

```ts
  pricePromoLabel: "限时翻倍",
  priceWas: "（原{v}）",
  pricePrev: "（旧{v}）",
```

在 `EN_T` 对应位置加入：

```ts
  pricePromoLabel: "Limited boost",
  priceWas: " (was {v})",
  pricePrev: " (prev {v})",
```

- [ ] **Step 2: 折叠行加促销标注**

在 `src/panels/PricePanel.tsx` 的 `renderLimitRow` 中，把：

```ts
    const req = m.usageLimit != null ? `$${m.usageLimit}` : "\u2014"
```

替换为：

```ts
    const cap = m.usageLimit != null ? `$${m.usageLimit}` : ""
    const badge = m.promo ? (m.promo.multiplier != null ? `${m.promo.multiplier}x` : "*") : ""
    const req = badge + cap || "\u2014"
```

- [ ] **Step 3: fieldLine 支持促销原值文案**

在 `renderPriceDetail` 中，把 `fieldLine` 的签名与 oldSnippet 改为：

```ts
    const fieldLine = (labelPad: string, cur: number | null, old: number | null, numPart: (n: number) => string, unit: string, increaseIsGood: boolean, oldIsPromo = false): JSX.Element => {
```

```ts
      const oldSnippet = oldIsPromo ? t("priceWas", { v: numPart(old) }) : t("pricePrev", { v: numPart(old) })
```

（原 `const oldSnippet = \`（旧${numPart(old)}）\`` 一行删除）

- [ ] **Step 4: 详情顶部加促销标签行**

在 `const lines: JSX.Element[] = []` 之后、`const tiers = m.variants` 之前插入：

```ts
    if (m.promo) {
      const labelPrefix = `  \u251c ${t("pricePromoLabel")}: `
      const labelMax = Math.max(4, availW - visualWidth(labelPrefix))
      lines.push(<text fg={colors().warning} selectable={false}>{labelPrefix + abbreviateName(m.promo.label, labelMax)}</text>)
    }
```

- [ ] **Step 5: 限额行的原值来源优先用促销原值**

把现有的：

```ts
    const limitFields: [string, number, number | null][] = [
      [t("priceReq5h"), m.limits.fiveHour, prev?.limits.fiveHour ?? null],
      [t("priceReqWeek"), m.limits.weekly, prev?.limits.weekly ?? null],
      [t("priceReqMonth"), m.limits.monthly, prev?.limits.monthly ?? null],
    ]
    for (const [fl, cur, old] of limitFields) {
      lines.push(fieldLine(pad13(`  \u251c ${fl}:`), cur, old, fmtNumLimit, "", true))
    }
```

替换为：

```ts
    const orig = m.originalLimits
    const limitFields: [string, number, number | null, boolean][] = [
      [t("priceReq5h"), m.limits.fiveHour, orig?.fiveHour ?? prev?.limits.fiveHour ?? null, !!orig],
      [t("priceReqWeek"), m.limits.weekly, orig?.weekly ?? prev?.limits.weekly ?? null, !!orig],
      [t("priceReqMonth"), m.limits.monthly, orig?.monthly ?? prev?.limits.monthly ?? null, !!orig],
    ]
    for (const [fl, cur, old, isPromo] of limitFields) {
      lines.push(fieldLine(pad13(`  \u251c ${fl}:`), cur, old, fmtNumLimit, "", true, isPromo))
    }
```

- [ ] **Step 6: 详情加「月限额($)」原值对比行**

在 `limitFields` 循环之后、`const meta` 之前插入：

```ts
    if (m.originalUsageLimit != null && m.usageLimit != null) {
      lines.push(fieldLine(pad13(`  \u251c ${t("priceUsage")}:`), m.usageLimit, m.originalUsageLimit, fmtNumPrice, "", true, true))
    }
```

- [ ] **Step 7: 类型检查与构建**

Run: `bun run build`
Expected: 构建成功，无 TypeScript 错误（输出 `dist/tui.js`）

- [ ] **Step 8: 提交**

```bash
git add src/i18n.ts src/panels/PricePanel.tsx dist/tui.js
git commit -m "feat(ui): 折叠行促销标注(4x\$60)与详情原值→促销值展示"
```

---

### Task 3: 端到端验证与缓存更新

**Files:**
- Modify: `dist/tui.js`（构建产物）
- 覆盖：`C:\Users\sleter\.cache\opencode\packages\opencode-go-usage-tui@latest\node_modules\opencode-go-usage-tui\dist\tui.js`

**Interfaces:**
- Consumes: Task 1/2 的成果
- Produces: 本机可立即生效的插件

- [ ] **Step 1: 全量测试**

Run: `bun test`
Expected: 全部测试 PASS。

- [ ] **Step 2: 用实时抓取数据做端到端解析验证**

Run:
```bash
bun -e "import { readFileSync } from 'node:fs'; import { parsePricingHtml } from './src/pricing.ts'; const d = parsePricingHtml(readFileSync('test/fixtures/docs-go.html','utf8')); const m = d.models.find(x=>x.id==='deepseek-v4-1-flash'); console.log(JSON.stringify({promo:m.promo, originalLimits:m.originalLimits, originalUsageLimit:m.originalUsageLimit, usageLimit:m.usageLimit, variants:m.variants.length, anyEmpty:d.models.filter(x=>x.variants.length===0).length}, null, 2));"
```
Expected: `promo.multiplier` 为 `4`、`originalLimits.fiveHour` 为 `6500`、`originalUsageLimit` 为 `15`、`variants` 为 `2`、`anyEmpty` 为 `0`。

- [ ] **Step 3: 覆盖本机缓存 dist**

```powershell
Copy-Item ".\dist\tui.js" "C:\Users\sleter\.cache\opencode\packages\opencode-go-usage-tui@latest\node_modules\opencode-go-usage-tui\dist\tui.js" -Force
```
Expected: 复制成功；重启 opencode 后折叠行显示 `4x$60`、详情显示「限时翻倍」标签与原值对比。

- [ ] **Step 4: 提交（如需同步 dist）**

```bash
git add dist/tui.js
git commit -m "chore: 重新构建 dist"
```

---

## 手工验收清单（UI 无法自动化）

- [ ] 折叠行 `DeepSeek V4.1 Flash` 显示为 `4x$60`，且不换行、不挤掉名称
- [ ] 展开该模型显示「限时翻倍: 4x · Ends Sep 20」标签
- [ ] 5h/周/月请求行显示 `26,000（原6,500）` 等
- [ ] 月限额行显示 `$60（原$15）`
- [ ] 非促销模型（如 DeepSeek V4 Pro）折叠行为 `$15`、详情无促销标签
- [ ] 英文界面下原值文案为 `(was 6,500)`（不残留中文）
- [ ] 窄屏（列数 < 90）面板隐藏行为不变
