# 限额表限时翻倍（促销）信息展示 — 设计文档

日期：2026-09-14

## 背景

官方在 `opencode.ai/docs/go` 的「模型限额」表中，对限时翻倍的模型加入了促销标注，例如 DeepSeek V4.1 Flash：

```html
<tr>
  <td>DeepSeek V4.1 Flash<br><small>4x · Ends Sep 20</small></td>
  <td><del>6,500</del><br><strong>26,000</strong></td>
  <td><del>16,250</del><br><strong>65,000</strong></td>
  <td><del>32,500</del><br><strong>130,000</strong></td>
</tr>
```

价格表中该模型的「月限额」「usage limit」列同样带促销信息：

```html
<td><del>$15</del> <strong>$60</strong><br><small>4x · Ends Sep 20</small></td>
```

含义：5 小时/周/月的请求限额与月限额 `$` 在促销期内翻倍（`<del>` = 原值，`<strong>` = 促销值），促销为 `4x`，截至 `Sep 20`。

当前解析器为修复一次崩溃，刻意丢弃了 `<del>` 旧值与 `<small>` 文案（只保留当前值）。本设计在**不回归该崩溃修复**的前提下，把促销信息结构化保留并展示到 UI。

## 目标

1. 折叠行显示该模型存在限时翻倍标注（紧凑形式）。
2. 展开详情显示促销标签（倍数 + 截止）与「原值 → 促销值」对比。
3. 不破坏现有解析匹配逻辑（模型名必须继续剥离 `<small>`，杜绝 `variants=[]` 崩溃）。
4. 中英双语。

## 非目标

- 不改变 `comparePricing` 的「变化检测」语义（促销字段不参与变化对比；限额数值本身变化时仍会由既有逻辑检测并高亮）。
- 不新增抓取来源或接口。
- 不做促销到期提醒/倒计时。

## 数据模型（`src/pricing.ts`）

`ModelPrice` 新增字段（全部可为空，兼容已保存的 store 旧数据）：

```ts
export interface PromoInfo {
  label: string            // 规范化文本（英文月份转数字），如 "4x · End 9.20"
  multiplier: number | null // 尽力提取，如 4
  endsAt: string | null     // 尽力提取并规范化，如 "9.20"
}

export interface ModelPrice {
  // ...现有字段不变...
  promo: PromoInfo | null
  originalLimits: { fiveHour: number; weekly: number; monthly: number } | null
  originalUsageLimit: number | null
}
```

## 解析（`src/pricing.ts`）

新增结构化单元格解析：

```ts
function parseCell(html: string): { text: string; original: string | null; note: string | null }
//  original = 第一个 <del|s|strike> 内的文本（官方原值），无则 null
//  note     = 第一个 <small> 内的文本（促销/说明文案），无则 null
//  text     = 去掉 del 与 small 后的文本（等价于现有 cleanText 结果）
```

- `text` 必须与现有 `cleanText` 结果一致：模型名仍剥离 `<small>`，保证与价格表归一化后匹配（不回归崩溃）。
- `cleanText` 保留，作为 `parseCell` 内部提取各片段后的清理函数。

数据来源：

| 促销数据 | 来源单元格 |
| ---- | ---- |
| `promo.label` | 限额表模型名列的 `note` |
| `promo.multiplier` | 从 `label` 正则 `/^\s*(\d+(?:\.\d+)?)\s*[x×]/i` 提取 |
| `promo.endsAt` | 从 `label` 正则 `/(?:Ends?|Until|至|止)\s*(.+)$/i` 提取 |
| `originalLimits.*` | 限额表 5h/周/月 数值单元格的 `original` |
| `originalUsageLimit` | 价格表月限额单元格的 `original` |

- 若限额表模型名列 `note` 为空 → `promo = null`（无促销，UI 行为同现状）。
- `multiplier`/`endsAt` 提取失败时为 `null`，不影响 `label` 展示。
- 促销过期后官方移除 `<small>`/`<del>` → 下次抓取自然得到 `promo=null`、`original*=null`。

## UI（`src/panels/PricePanel.tsx`）

### 折叠行

在既有 `justify(name, value)` 的 `value` 中拼接促销标注，倍数在前、无空格，以省列宽：

```
DeepSeek V4.1 Flash          4x$60 ▸
```

规则（`4x` 中的 `4` 来自 `promo.multiplier`；若为 `null` 则退化为通用标记 `*`）：
- 有 `promo` + 有限额 `usageLimit` → `4x$60`（multiplier 为 `null` 时 `*$60`）
- 有 `promo` + 无限额 → `4x`（multiplier 为 `null` 时 `*`）
- 无 `promo` → `$60`（无限额时为 `—`，维持现状）

模型名仍以 `abbreviateName(name, 18)` 截断。

### 展开详情

在字段清单最前面加入促销标签行；请求限额与月限额行以「原值 → 促销值」形式展示：

```
DeepSeek V4.1 Flash               4x$60 ▸
  ├ 限时翻倍: 4x · End 9.20
  ├ In:        $0.15/MTok
  ├ Out:       $0.60/MTok
  ├ Cache In:  $0.003/MTok
  ├ Cache Wr:  -
  ├ 5h req:    26,000（原6,500）
  ├ Wk req:    65,000（原16,250）
  ├ Mo req:    130,000（原32,500）
  ├ 月限额($): $60（原$15）
  ├ SDK:       @ai-sdk/openai-compatible
  ├ Retention: 0 days*
  └ Training:  Not used
```

要点：
- 复用现有 `fieldLine` 的旧值展示机制（`（旧N）` 片段 + 宽度守卫，放不下时省略）。
- old 来源优先级：**页面内促销原值（`originalLimits`/`originalUsageLimit`）> 上次抓取的 `previous` 对比值**。
- 促销值按方向着色：沿用 `fieldLine` 的 `increaseIsGood`（限额升=绿）。
- 新增一行「月限额($)」（复用现有 `priceUsage` key），仅在该模型有 `originalUsageLimit` 时显示。
- 无 `promo`/无原值 → 不显示促销标签行，行为与现状一致。

## i18n（`src/i18n.ts`）

新增（中 / 英）：

| key | 中文 | 英文 |
| ---- | ---- | ---- |
| `pricePromoLabel` | 限时翻倍 | Limited boost |
| `priceWas` | （原{v}） | (was {v}) |
| `pricePrev` | （旧{v}） | (prev {v}) |

`pricePrev` 用于替换 `fieldLine` 中硬编码的中文 `（旧${...}）`，避免英文界面混入中文。

## 边界与错误处理

- 解析异常/无促销 → 各新字段为 `null`，UI 不显示，行为同现状。
- store 旧数据无新字段 → 视为 `null`。
- 仍保留上一轮修复的防御：`variants` 为空时详情显示「无数据」，绝不解引用 `undefined`。

## 测试（`test/pricing.test.ts`）

在现有 fixture（实时页面快照）基础上新增断言：

- DeepSeek V4.1 Flash：
  - `promo.multiplier === 4`
  - `promo.label` 含 `Sep 20`
  - `originalLimits.fiveHour === 6500`
  - `limits.fiveHour === 26000`
  - `originalUsageLimit === 15`
  - `usageLimit === 60`
  - `variants.length === 2`
- 回归：全表无 `variants.length === 0` 的模型。
- 非促销模型：`promo === null`。

## 改动文件

- `src/pricing.ts` — `parseCell`、数据模型扩展、促销提取
- `src/panels/PricePanel.tsx` — 折叠行标注、详情促销标签与对比
- `src/i18n.ts` — 新增文案 key
- `test/pricing.test.ts` — 新增/回归测试
