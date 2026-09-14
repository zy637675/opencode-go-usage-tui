import type { PricingStore } from "./pricing"

export interface ChangeLogOption { title: string; value: string }

// 生成「变化记录」对话框的选项。value 必须唯一：DialogSelect 同时用 value 作为
// 滚动锚点（DOM id）与高亮判断，若重复会导致滚动回弹到顶部且所有行一起高亮。
export function buildChangeLogOptions(
  history: PricingStore["history"],
  limit: number,
  typeLabel: (type: string) => string,
  fieldLabel: (field: string) => string,
  emptyText: string,
): ChangeLogOption[] {
  const options: ChangeLogOption[] = []
  let seq = 0
  for (const h of history.slice(0, limit)) {
    const d = new Date(h.fetchTime)
    const pad = (n: number) => String(n).padStart(2, "0")
    const time = `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
    options.push({ title: `${time}  (${h.summary.total})`, value: `h${seq++}` })
    for (const c of h.changes) {
      const detail = (c.changes ?? []).slice(0, 3)
        .map((x) => `${fieldLabel(x.field)} ${x.oldValue ?? "-"}\u2192${x.newValue ?? "-"}`)
        .join("  ")
      options.push({ title: `  [${typeLabel(c.type)}] ${c.modelName}${detail ? "  " + detail : ""}`, value: `c${seq++}` })
    }
  }
  if (!options.length) options.push({ title: emptyText, value: "empty" })
  return options
}
