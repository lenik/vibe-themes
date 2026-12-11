# Vibe Themes

共享配色主题，四组顺序：**Persona → Vibe → Festival → Country**。

| 包 | 路径 | 角色 |
|----|------|------|
| `vibe-themes` | `/` | Node 库 — 目录、色板、生成的 VS Code 主题 |
| `vibe-themes-vscode` | [`app/vscode/`](app/vscode/) | VS Code / Cursor 扩展 |

## 如何阅读主题

- **README** — 仅作简短概览（本文）。
- **设计文档** — 色彩理解与各主题氛围说明：[`docs/themes/`](docs/themes/)。
- **Lookfeel** — 每主题静态站（`home/public/lookfeel/`）与文档构图（`home/public/lookfeel-div/`）。
- 模型：[`docs/design/model.md`](docs/design/model.md)。

浅/深色是**独立手作**，不是自动反相。生成：`pnpm run generate`。

## 目录（仅名称）

### Persona

气质与身份外壳——浅/深各自独立手作。

- Innocent
- Maiden
- LGBTQ
- Lesbian
- Lady
- Gal
- Tomboy
- Gym-Bro
- Femboy
- Moe-Girl
- Tycoon
- Rugged
- Agent
- Heir
- Lolita

### Vibe

影视、终端、美妆、水果、针织手作与故事氛围。

- MS-DOS
- Matrix-II
- Resident-Evil
- Windows-95
- OSX
- X-Files
- Yesterday
- Morandi
- Aroma
- Ballet
- Perfume
- Makeup
- Grape
- Tomato
- Mangosteen
- Knit
- Liaozhai
- Thrones

### Festival

日历月份的季节浅/深成对色板。

- January
- February
- March
- April
- May
- June
- July
- August
- September
- October
- November
- December

### Country

文化风景／工艺／仪式色板——不是国旗，也不是语言清单。

- Brasil
- Canada
- China
- German
- India
- Italy
- Japan
- Russia
- Taiwan
- Thai
- UK
- Ukraine
- USA
- Viet
- France
- Mexico
- Korea
- Arab
- Indonesia
- Turkey
- Greece
- Philippines

## 开发

```bash
pnpm install
pnpm run generate
pnpm --filter vibe-themes-home run preview
```
