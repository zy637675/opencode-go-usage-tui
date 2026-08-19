# opencode-go-usage-tui

<div align="center">

🌏 **语言 / Language:** [简体中文](/README.md) | [English](/README_EN.md)

</div>

在 OpenCode 侧边栏实时显示 OpenCode Go 额度用量（5小时/每周/每月）。

支持中英双语界面（`/go-lang` 切换，首次启动自动引导选择语言）。

## 安装

### 方式一：OpenCode 命令安装（推荐）

在 OpenCode 中按 **`Ctrl+P`** 打开命令面板，搜索 **`install plugin`**，输入：

```
opencode-go-usage-tui@latest
```

回车完成安装，重启 OpenCode 后侧边栏即可看到"Go 用量"面板。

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
2. **auth cookie**：浏览器 F12 → Application → Cookies → opencode.ai → 复制 `auth` 的值（`Fe26.2*` 开头）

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
  "cookie": "Fe26.2*..."
}
```

## 获取 auth cookie

1. Chrome 登录 opencode.ai
2. 按 F12 打开开发者工具 → Application → Cookies → 选中 opencode.ai
3. 找到 `auth` 一项，复制 Value 值

Cookie 有效期约 1 年，过期后重新获取。

## 使用

- 侧边栏面板每 60 秒自动刷新（可用 `OPENCODE_GO_CHECK_INTERVAL` 环境变量调整，单位毫秒）
- 用量超过阈值（默认 80%，可用 `OPENCODE_GO_WARN_THRESHOLD` 调整）显示为红色
- 点击面板标题可折叠/展开
- 配置错误时面板会提示"未配置账号"，输入 `/go-config` 即可设置
- 面板标题显示当前插件版本号（如 `v1.1.0`）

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