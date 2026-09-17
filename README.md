# opencode-go-usage-tui

<div align="center">

🌏 **语言 / Language:** [简体中文](https://github.com/zy637675/opencode-go-usage-tui/blob/main/README.md) | [English](https://github.com/zy637675/opencode-go-usage-tui/blob/main/README_EN.md)

</div>

在 OpenCode 侧边栏实时显示 OpenCode Go 额度用量（5小时/每周/每月）与模型请求限额。

支持中英双语界面（`/go-lang` 切换，首次启动自动引导选择语言）。

## 功能

- **双独立面板**：`Go 用量`（额度百分比 + 进度条）+ `模型限额`，可独立折叠
- **模型限额一览**：折叠行显示各模型用量上限（$），点击行内展开查看价格明细与完整请求数限额（每5小时/每周/每月）
- **多档价格分档展示**：支持按上下文分档计价的模型（如 GPT 5.6 Luna ≤272K / >272K、DeepSeek V4 Off-Peak / Peak），逐档列出输入/输出/缓存价
- **限时翻倍促销**：带促销的模型折叠行在价格前显示倍数（如 `4x$60`），展开详情显示「限时翻倍」标签与各档「原值→促销值」（如 `26,000（原6,500）`、`$60（原$15）`），截止日期以数字显示（`End 9.20`）
- **变化高亮与记录**：新增模型=绿色、价格变化=蓝色、限额变化=橙色；展开可见同档位涨跌箭头；面板底部显示最近一次变化的明细清单
- **关注模型**：`/go-settings` 设置关注的白名单，只显示你关心的模型
- **刷新间隔可调**：用量刷新和限额刷新间隔均可通过 `/go-settings` 设置（秒）
- **安全加密**：auth cookie 用 AES-256-GCM 加密存储，旧明文自动迁移
- **自动提醒**：价格/限额变化时弹 toast 通知，变化历史保留最近 10 次

## 安装

### 方式一：OpenCode 命令安装（推荐）

在 OpenCode 中按 **`Ctrl+P`** 打开命令面板，搜索 **`install plugin`**，输入：

```
opencode-go-usage-tui@latest
```

回车完成安装，重启 OpenCode 后侧边栏即可看到两个面板。

### 方式二：npm 全局安装

```bash
npm install -g opencode-go-usage-tui
```

然后在 `~/.config/opencode/tui.json` 的 `plugin` 数组添加：

```json
{
  "plugin": ["opencode-go-usage-tui@latest"]
}
```

重启 OpenCode 生效。

## 配置

### 方式一：斜杠命令（推荐）

在 TUI 中执行：

```
/go-config
```

按提示输入两项（每人不同，需登录 opencode.ai 获取）：

1. **workspace_id**：`wrk_` 开头，在 opencode.ai 控制台 URL 中获取
2. **控制台会话 cookie**：浏览器 F12 → Application → Cookies → opencode.ai → 复制 `__Host-console_session` 的值

配置保存在 `~/.config/opencode/`：

- `go-usage-config.json` — workspace_id（明文，非敏感）
- `go-auth-cookie.enc` — auth cookie（**AES-256-GCM 加密**）
- `.encryption-key` — 加密密钥（32 字节随机生成）

> 🔒 **安全说明**：cookie 以 AES-256-GCM 加密存储，密钥随机生成且独立保存，文件被备份/同步/日志收集不会泄露 cookie。旧版明文文件（`go-auth-cookie.txt` / config.json 内嵌 cookie）首次读取时**自动迁移**为加密存储并清理明文。
>
> ⚠️ 局限：密钥与密文同目录，能防御"被动泄露"（备份/同步），无法防御能读取该目录的本地恶意程序。如需更强保护可改用系统级凭据存储。

### 方式二：环境变量

| 环境变量 | 说明 |
| -------- | ---- |
| `OPENCODE_GO_WORKSPACE_ID` | 工作空间 ID |
| `OPENCODE_GO_AUTH_COOKIE` | auth cookie 值 |

### 方式三：配置文件

手动创建 `~/.config/opencode/go-usage-config.json`：

```json
{
  "workspace_id": "wrk_xxxxxxxxxxxx",
  "cookie": "__Host-console_session 的值",
  "ui": {
    "usage_panel": true,
    "price_panel": true
  },
  "focus_models": ["grok-4-5"],
  "refresh_interval_sec": 60,
  "pricing_interval_sec": 1800
}
```

| 字段 | 说明 |
| ---- | ---- |
| `ui.usage_panel` | 显示/隐藏用量面板（默认 true） |
| `ui.price_panel` | 显示/隐藏限额面板（默认 true） |
| `focus_models` | 关注模型白名单（空数组显示全部） |
| `refresh_interval_sec` | 用量刷新间隔秒数（默认 60） |
| `pricing_interval_sec` | 限额刷新间隔秒数（默认 1800） |
| `history_limit` | 变化记录保留条数（默认 50） |
| `docs_url` | 定价页地址（官方改版时可用，留空用内置默认） |
| `usage_endpoint` | `_server` 接口端点（留空用内置默认） |
| `usage_server_id` | 用量聚合函数 id（官方改哈希时可热修） |
| `details_server_id` | 按模型明细函数 id（官方改哈希时可热修） |

以上字段均可用环境变量覆盖（优先级更高）：`OPENCODE_GO_HISTORY_LIMIT`、`OPENCODE_GO_DOCS_URL`、`OPENCODE_GO_USAGE_ENDPOINT`、`OPENCODE_GO_USAGE_SERVER_ID`、`OPENCODE_GO_DETAILS_SERVER_ID`。

## 获取控制台会话 cookie

1. Chrome 登录 opencode.ai 控制台
2. 按 F12 打开开发者工具 → Application → Cookies → 选中 opencode.ai
3. 找到 `__Host-console_session` 一项，复制 Value 值

会话有有效期，过期后按上述步骤重新获取。

> ℹ️ 官方控制台改版后，用量改由 `GET /console/api/go/status` 提供（认证使用 `__Host-console_session`），旧的 `auth` cookie 与 `/_server` 接口已失效。

## 使用

- **`/go-config`**：设置 workspace_id 和 auth cookie
- **`/go-settings`**：设置关注模型、用量刷新间隔、限额刷新间隔
- **`/go-changes`**：查看历次价格/限额变化（按时间分组、字段名本地化）
- **`/go-lang`**：切换 中文 / English
- 用量超过阈值（默认 80%，可用 `OPENCODE_GO_WARN_THRESHOLD` 调整）显示为红色
- 点击面板标题可折叠/展开
- 5小时/每周/每月用量各自带「显示详情」：展开后按模型列出占用%、用量($)、配额($)，可同时展开多个区间
- 终端窗口过窄（总列数 < 90）时自动隐藏侧栏面板，拉宽后恢复显示
- 面板标题显示当前插件版本号（如 `v1.4.1`）

## 模型请求限额面板

- 折叠行：`模型名 + 用量上限($)`（带限时翻倍时前缀倍数，如 `4x$60`），两端对齐、永不折行；点击任意行展开详情
- 展开详情（逐行清单）：
  - 限时翻倍——带促销的模型显示「限时翻倍」标签（倍数与截止日期，如 `4x · End 9.20`）及各档「原值→促销值」（如 `26,000（原6,500）`、`$60（原$15）`）
  - 价格明细——多档模型按档位逐块列出输入/输出/缓存读/缓存写（$/MTok），价格变化时带 ↑/↓ 涨跌箭头
  - 请求限额——每5小时 / 每周 / 每月的完整精确请求数（千分位显示，如 `2,050`）
  - 元数据——SDK、数据保留期、训练用途
- 数据从 opencode.ai/docs/go 实时抓取公开页面（无需登录）
- 默认每 30 分钟自动刷新（可用 `/go-settings` 或 `pricing_interval_sec` 调整）
- 每次刷新自动对比上次数据：
  - 变化行着色：新增=绿、价格变化=蓝、限额变化=橙，点击展开查看细节
  - 展开详情中，变动字段的当前值按方向着色（价格升=红/降=绿，限额升=绿/降=红），并内联显示旧值 `（旧N）`
  - 设置了「关注模型」时，新增模型仍会显示（绿色高亮），不会被关注列表隐藏
  - toast 提醒 + 面板底部"限额变化记录"清单，历史保留最近 10 次到 `go-pricing-data.json`
- 额度达到 100%（`rate-limited` 状态）时仍正常显示用量与重置时间，不会出现"查询失败"

## 语言

- 首次安装启动时自动弹出语言选择，选择后若未配置账号会继续引导 `/go-config`
- 随时执行 `/go-lang` 可切换 中文 / English，语言偏好会记住
- 自动检测系统语言（中文系统默认中文，其余默认英文）

## 开发

```bash
# 构建
bun run build.tui.mjs
# 或
npm run build
```

## License

MIT