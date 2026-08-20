# AGENTS.md — 文档库维护说明（供 AI / 协作者阅读）

这份文件用于让任何 AI 或协作者快速理解「⚔️ Cities and Armies Server」文档库的运作方式，并按照既定规范维护它。**开始任何修改前请先通读本文件。**

---

## 一、项目概述

本目录是一个 Minecraft 服务器（Forge 1.20.1）的**玩家/管理员文档库**。主题为「发展技术、在领地外交战」，整合包内含机械动力(Create)、FTB 系列、FutureShop、Litematica、New TARDIS、Doctor Who 重生、TaCZ 枪械、JEI、Inventory Essentials、Essential 等模组。

技术形态：
- 源文件为 **Markdown（.md）**，按层次组织
- 通过 `node build-docs.js` 打包成**单文件 `docs.html`** 发布
- `docs.html` 内嵌全部 md 内容，运行时用 CDN 在线库（marked + highlight.js）渲染
- 可整体上传至 GitHub Pages 提供在线访问

---

## 二、目录结构

```
document/
├── AGENTS.md                  ← 本说明文件（勿删）
├── index.md                   ← 首页导航（入口）
├── build-docs.js              ← 构建脚本（把 md → docs.html）
├── docs.html                  ← 构建产物（发布用，由脚本生成）
├── _research/                 ← 调研中间产物（内部参考，不纳入文档库/构建）
├── player/                    ← 普通用户文档
│   ├── getting-started.md     ← 新手指南
│   ├── server-rules.md        ← 服务器规则
│   ├── faq.md                 ← 常见问题
│   └── mods/                  ← 各模组使用文档
│       ├── create.md          ← 机械动力
│       ├── ftb-quests.md      ← FTB Quests 任务
│       ├── ftb-teams.md       ← FTB Teams 队伍
│       ├── ftb-chunks.md      ← FTB Chunks 领地
│       ├── ftb-ranks.md       ← FTB Ranks 权限
│       ├── futureshop.md      ← FutureShop 经济商店
│       ├── litematica.md      ← 投影建造
│       ├── new-tardis.md      ← New TARDIS 时间机器
│       ├── regeneration.md    ← Doctor Who 重生
│       ├── tacz.md            ← TaCZ 枪械
│       ├── jei.md             ← JEI 物品查询
│       ├── inventory-essentials.md  ← 背包增强
│       └── essential.md       ← Essential 社交
└── admin/                     ← 管理员文档
    ├── admin-getting-started.md  ← 管理入门
    ├── permissions.md            ← 权限配置
    ├── backup-management.md     ← 备份管理
    ├── server-maintenance.md     ← 服务器维护
    └── commands-overview.md     ← 管理指令总览
```

---

## 三、维护规范

### 3.1 新增/修改文档的纪律

1. **一个模组一个文件**：模组文档统一放 `player/mods/` 或对应分类，不要堆在一个大文件里。
2. **物品列英文 ID**：每个物品必须标注英文名称 / registry ID（如 `create:shaft`、`deagle_50`），有 NBT 标签的注明 NBT。
3. **指令必须完整**：每个指令给出 `/格式`、参数说明、适用权限、简明示例。玩家指令与管理员指令分栏。
4. **保持链接一致**：`index.md` 中的导航链接、文档内部相对链接（`mods/xxx.md`、`../../admin/xxx.md`）必须与实际路径完全一致。
5. **待补项标注**：尚待填充的真实信息（如下载链接、管理员联系方式）统一写成 `_（待添加）_`，不要凭空捏造 URL。
6. **不臆想技术细节**：模组指令、物品、数值以实际游戏/JEI/官方文档为准；不确定时如实说明"以游戏内为准"，不编造。
7. **不纳入 `_research/`**：调研原始报告放在 `_research/`，仅供人工参考，不参与构建，也不要被误当成正式文档。

### 3.2 分类归属

| 分类目录 | 归属文档 |
|----------|----------|
| 根目录 | `index.md`（唯一） |
| `player/` | 新手指南、规则、FAQ |
| `player/mods/` | 各模组玩家使用文档 |
| `admin/` | 管理入门、权限、备份、维护、指令总览 |

---

## 四、重新发布流程

### 4.1 重新生成网页版（修改文档后必做）

```bash
cd <本目录>          # document/
node build-docs.js
```

- 脚本会自动扫描并**内嵌**全部 `.md`（自动排除 `_research/`）
- 产出 `docs.html`（单文件、约 90KB、即开即用）
- `docs.html` 是**构建产物**，不要手工编辑其内容——改了也会在下次构建时被覆盖

### 4.2 分组规则（脚本内置）

`build-docs.js` 顶部的 `GROUPS` 数组定义了侧边栏分组：

| 分组 | 目录 |
|------|------|
| 概览 | 根目录 `index.md` |
| 玩家指南 | `player/` 指定的 3 个文件 |
| 模组文档 | 自动扫描 `player/mods/` 全部 md |
| 管理员文档 | 自动扫描 `admin/` 全部 md |

新增模组文档 → 直接放入 `player/mods/`，重新构建即自动出现在「模组文档」分组，无需改脚本。
新增分组 → 需编辑 `GROUPS` 数组。

### 4.3 部署到 GitHub Pages（手动）

1. push 仓库到 GitHub
2. Settings → Pages → Source: `Deploy from a branch` / `main` / `/ (root)`
3. 访问 `https://<用户名>.github.io/<仓库>/docs.html`
4. 想在根路径打开：把 `docs.html` 重命名为 `index.html`

---

## 五、给 AI 的执行提示（负责任务时遵循）

- 若用户要求"更新某模组文档"：定位 `player/mods/<模组>.md` 对应文件修改，后在 `build-docs.js` 确认有对应分组，最后跑 `node build-docs.js` 重建。
- 若用户要求"新增某模组"：创建 `player/mods/<模组>.md`（套用现有模组文档章节模板），更新 `index.md` 导航，重建。
- 若用户要求"改样式/主题"：编辑 `build-docs.js` 中的 `<style>` 与 HTML 模板（CSS 变量集中在 `:root`），重建。
- 若用户问"文档某处是错的"：优先查 `_research/` 原始调研与官方文档核实，不要凭记忆编造。
- 输出的文件链接一律用 `computer://<绝对路径>` 形式提供给用户。

---

## 六、待办 / 已知占位

- [ ] 首页与新手指南中的「下载整合包」链接待填真实地址
- [ ] 首页「联系管理员」方式待填
- [ ] 重生模组在 Forge 1.20.1 上的准确版本待与服务器实际配置校准（文档已用 RegenCraft 指令集作基准并标注提示）

> 完成任务时若清除占位，请同步在根目录 `index.md` 更新链接。