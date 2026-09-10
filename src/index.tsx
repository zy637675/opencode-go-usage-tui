/** @jsxImportSource @opentui/solid */
import type {
  TuiPlugin,
  TuiPluginApi,
  TuiSlotContext,
  TuiSlotPlugin,
  TuiPluginModule,
  TuiThemeCurrent,
} from "@opencode-ai/plugin/tui"
import type { JSX } from "@opentui/solid"
import { setLangCode, t } from "./state"
import { detectLang } from "./i18n"
import type { LangCode } from "./i18n"
import { kvTryGet, kvTrySet } from "./helpers"
import { KV_PREFIX } from "./config"
import { GoUsagePanel } from "./panels/GoUsagePanel"
import { PricePanel } from "./panels/PricePanel"
import { runConfigDialog, runLangDialog, runSettingsDialog, runChangesDialog } from "./ui/dialogs"

function createSidebarSlot(api: TuiPluginApi): TuiSlotPlugin {
  return {
    order: 60,
    slots: {
      sidebar_content(ctx: TuiSlotContext, _input: { session_id: string }): JSX.Element {
        return <GoUsagePanel theme={ctx.theme.current} api={api} />
      },
    },
  }
}

function createPricingSlot(api: TuiPluginApi): TuiSlotPlugin {
  return {
    order: 61,
    slots: {
      sidebar_content(ctx: TuiSlotContext, _input: { session_id: string }): JSX.Element {
        return <PricePanel theme={ctx.theme.current} api={api} />
      },
    },
  }
}

const tui: TuiPlugin = async (api: TuiPluginApi) => {
  // 优雅降级：宿主插件 API 变化/缺失时不崩溃（仅跳过对应能力）
  try {
    if (typeof (api as any).slots?.register === "function") {
      api.slots.register(createSidebarSlot(api))
      api.slots.register(createPricingSlot(api))
    }
  } catch { /* 宿主 slots API 不可用则跳过 */ }

  // 恢复已保存的语言；若无则按系统检测
  const savedLang = kvTryGet(api, `${KV_PREFIX}.lang`) as LangCode | undefined
  if (savedLang === "zh" || savedLang === "en") setLangCode(savedLang)
  else setLangCode(detectLang())

  // 首次启动引导：已引导过则跳过（用 kv 标记）
  const onboarded = kvTryGet(api, `${KV_PREFIX}.onboarded`)
  if (!onboarded) {
    kvTrySet(api, `${KV_PREFIX}.onboarded`, "1")
    setTimeout(() => {
      // 通过 trigger 触发语言选择命令，命令 onSelect 会拿到 dialog 栈并弹窗
      try { api.command.trigger("go-usage.lang") } catch { /* 命令未就绪时忽略 */ }
    }, 1500)
  }

  try {
    api.command?.register(() => [
    {
      title: t("cmdTitle"),
      value: "go-usage.config",
      description: t("cmdDesc"),
      slash: { name: "go-config" },
      onSelect: (dialog) => runConfigDialog(api, dialog),
    },
    {
      title: t("langCmdTitle"),
      value: "go-usage.lang",
      description: t("langCmdDesc"),
      slash: { name: "go-lang" },
      onSelect: (dialog) => runLangDialog(api, dialog),
    },
    {
      title: t("settingsTitle"),
      value: "go-usage.settings",
      description: t("settingsDesc"),
      slash: { name: "go-settings" },
      onSelect: (dialog) => runSettingsDialog(api, dialog),
    },
    {
      title: t("changesCmdTitle"),
      value: "go-usage.changes",
      description: t("changesCmdDesc"),
      slash: { name: "go-changes" },
      onSelect: (dialog) => runChangesDialog(api, dialog),
    },
  ])
  } catch { /* 命令 API 不可用则跳过 */ }
}

const mod: TuiPluginModule & { id: string } = {
  id: "opencode-go-usage-tui",
  tui,
}

export default mod