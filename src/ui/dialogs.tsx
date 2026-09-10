/** @jsxImportSource @opentui/solid */
import type { TuiPluginApi } from "@opencode-ai/plugin/tui"
import { loadConfig, saveConfig, KV_PREFIX } from "../config"
import { t, langCode, setLangCode, setConfigTick, sharedPricing } from "../state"
import { kvTryGet, kvTrySet, toastTry } from "../helpers"
import { loadPricingStore } from "../pricing"
import { LANG_META } from "../i18n"
import type { LangCode } from "../i18n"

export function runConfigDialog(api: TuiPluginApi, dialog: any): void {
  dialog?.replace(() => (
    <api.ui.DialogPrompt
      title={t("wsPromptTitle")}
      description={() => (
        <text selectable={false}>{t("wsPromptDesc")}</text>
      )}
      placeholder={t("wsPlaceholder")}
      onConfirm={(value) => {
        const wsId = value.trim()
        if (!wsId) { dialog?.clear(); return }
        saveConfig({ workspace_id: wsId })
        dialog?.replace(() => (
          <api.ui.DialogPrompt
            title={t("cookiePromptTitle")}
            description={() => (
              <text selectable={false}>{t("cookiePromptDesc")}</text>
            )}
            placeholder={t("cookiePlaceholder")}
            onConfirm={(val) => {
              const cookie = val.trim()
              if (!cookie) { dialog?.clear(); return }
              saveConfig({ cookie })
              setConfigTick((v) => v + 1)
              toastTry(api, { variant: "success", message: t("configSaved") })
              dialog?.clear()
            }}
            onCancel={() => dialog?.clear()}
          />
        ))
      }}
      onCancel={() => dialog?.clear()}
    />
  ))
}

export function runLangDialog(api: TuiPluginApi, dialog: any): void {
  dialog?.replace(() => (
    <api.ui.DialogSelect
      title={t("langTitle")}
      options={LANG_META.map((m) => ({
        title: `${m.label}${langCode() === m.code ? " \u2713" : ""}`,
        value: m.code,
      }))}
      onSelect={(opt) => {
        const code = opt.value as LangCode
        setLangCode(code)
        kvTrySet(api, `${KV_PREFIX}.lang`, code)
        toastTry(api, { message: code === "zh" ? t("langSwitchedZh") : t("langSwitchedEn") })
        // 语言选择后：若无配置则继续引导配置账号
        const cfg = loadConfig()
        if (!cfg.workspaceId || !cfg.authCookie) {
          runConfigDialog(api, dialog)
        } else {
          dialog?.clear()
        }
      }}
      onCancel={() => dialog?.clear()}
    />
  ))
}

export function runSettingsDialog(api: TuiPluginApi, dialog: any): void {
  let lastSelected: string | undefined
  const renderSettingsDialog = (dialog2: any) => {
    const cfg = loadConfig()
    const options = [
      {
        title: `${t("settingsFocus")} (${cfg.focusModels.length} ${t("countUnit")})`,
        value: "focus-models",
      },
      {
        title: `${t("settingsRefreshUsage")} (${Math.round(cfg.refreshIntervalMs / 1000)}s)`,
        value: "refresh-usage",
      },
      {
        title: `${t("settingsRefreshPricing")} (${Math.round(cfg.pricingIntervalMs / 1000)}s)`,
        value: "refresh-pricing",
      },
    ]
    dialog2?.replace(() => (
      <api.ui.DialogSelect
        title={t("settingsTitle")}
        options={options}
        onSelect={(opt) => {
          const value = opt.value
          if (value === "focus-models") {
            const renderFocusDialog = (dialog3: any) => {
              const cur = loadConfig().focusModels
              // 优先用内存中的价格数据；若尚未抓取/为空，则回退到本地存储文件（上次抓取结果）
              const live = sharedPricing()?.models
              const allModels = (live && live.length > 0) ? live : loadPricingStore().current.models
              const modelOptions = allModels.map((m) => ({
                title: `${cur.includes(m.id) ? "\u2611" : "\u2610"} ${m.name} (${m.pricing.input ?? "-"}/${m.pricing.output ?? "-"})`,
                value: m.id,
              }))
              const focusOptions = [
                ...modelOptions,
                { title: `${t("focusAllTitle", { n: cur.length })}`, value: "select-all" },
                { title: t("focusNone"), value: "clear-all" },
                { title: `${t("focusDone")} (${t("focusSelected", { n: cur.length })})`, value: "done" },
              ]
              dialog3?.replace(() => (
                <api.ui.DialogSelect
                  title={t("settingsFocus")}
                  options={focusOptions}
                  current={lastSelected}
                  onSelect={(opt2) => {
                    const v2 = opt2.value
                    if (v2 === "done") {
                      dialog3?.clear()
                      renderSettingsDialog(dialog2)
                    } else if (v2 === "select-all") {
                      const all = allModels.map((m) => m.id)
                      saveConfig({ focus_models: all })
                      setConfigTick((v) => v + 1)
                      toastTry(api, { variant: "success", message: t("settingsSaved") })
                      renderFocusDialog(dialog3)
                    } else if (v2 === "clear-all") {
                      saveConfig({ focus_models: [] })
                      setConfigTick((v) => v + 1)
                      toastTry(api, { variant: "success", message: t("settingsSaved") })
                      renderFocusDialog(dialog3)
                    } else {
                      const next = cur.includes(v2) ? cur.filter((id) => id !== v2) : [...cur, v2]
                      saveConfig({ focus_models: next })
                      setConfigTick((v) => v + 1)
                      lastSelected = v2
                      renderFocusDialog(dialog3)
                    }
                  }}
                  onCancel={() => dialog3?.clear()}
                />
              ))
            }
            renderFocusDialog(dialog2)
          } else if (value === "refresh-usage") {
            dialog2?.replace(() => (
              <api.ui.DialogPrompt
                title={t("settingsRefreshUsage")}
                description={() => <text selectable={false}>{t("refreshUsageHint")}</text>}
                placeholder="60"
                onConfirm={(val) => {
                  const sec = Number(val.trim())
                  if (!sec || sec <= 0) { dialog2?.clear(); return }
                  saveConfig({ refresh_interval_sec: sec })
                  setConfigTick((v) => v + 1)
                  toastTry(api, { variant: "success", message: t("settingsSaved") })
                  renderSettingsDialog(dialog2)
                }}
                onCancel={() => dialog2?.clear()}
              />
            ))
          } else if (value === "refresh-pricing") {
            dialog2?.replace(() => (
              <api.ui.DialogPrompt
                title={t("settingsRefreshPricing")}
                description={() => <text selectable={false}>{t("refreshPricingHint")}</text>}
                placeholder="1800"
                onConfirm={(val) => {
                  const sec = Number(val.trim())
                  if (!sec || sec <= 0) { dialog2?.clear(); return }
                  saveConfig({ pricing_interval_sec: sec })
                  setConfigTick((v) => v + 1)
                  toastTry(api, { variant: "success", message: t("settingsSaved") })
                  renderSettingsDialog(dialog2)
                }}
                onCancel={() => dialog2?.clear()}
              />
            ))
          }
        }}
        onCancel={() => dialog2?.clear()}
      />
    ))
  }
  renderSettingsDialog(dialog)
}

// 变化记录：列出历次"有变化"的刷新（只读、按时间分组、字段名本地化）
export function runChangesDialog(api: TuiPluginApi, dialog: any): void {
  const store = loadPricingStore()
  const limit = loadConfig().historyLimit || 50
  const fieldLabel = (f: string): string => {
    const key = f.replace(/^(pricing|limits)\./, "")
    const map: Record<string, string> = {
      input: t("priceInput"), output: t("priceOutput"),
      cachedRead: t("priceCacheRead"), cachedWrite: t("priceCacheWrite"),
      fiveHour: t("priceReq5h"), weekly: t("priceReqWeek"), monthly: t("priceReqMonth"),
      usageLimit: t("priceUsage"),
    }
    return map[key] ?? key
  }
  const options: { title: string; value: string }[] = []
  for (const h of store.history.slice(0, limit)) {
    const d = new Date(h.fetchTime)
    const pad = (n: number) => String(n).padStart(2, "0")
    const time = `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
    options.push({ title: `${time}  (${h.summary.total})`, value: "noop" })
    for (const c of h.changes) {
      const label = c.type === "added" ? t("typeAdded")
        : c.type === "removed" ? t("typeRemoved")
        : c.type === "pricing" ? t("typePricing")
        : t("typeLimits")
      const detail = (c.changes ?? []).slice(0, 3)
        .map((x) => `${fieldLabel(x.field)} ${x.oldValue ?? "-"}\u2192${x.newValue ?? "-"}`)
        .join("  ")
      options.push({ title: `  [${label}] ${c.modelName}${detail ? "  " + detail : ""}`, value: "noop" })
    }
  }
  if (!options.length) options.push({ title: t("priceChartEmpty"), value: "noop" })
  dialog?.replace(() => (
    <api.ui.DialogSelect
      title={t("changelogTitle")}
      options={options}
      onSelect={() => dialog?.clear()}
      onCancel={() => dialog?.clear()}
    />
  ))
}