# New TARDIS Mod 时间机器

New TARDIS Mod 带来完整的时间旅行体验。TARDIS 是一台有意识的时空飞船，内部是一个"外小内大"的非欧几里得口袋维度，可作为你的移动基地。

---

## 获得 TARDIS

### 生成方式

在当前的 Forge 版本中，需要**找到一架 TARDIS** 并让它"认可"你为驾驶员。找到 TARDIS 外箱后，用 TARDIS 钥匙点击开门，进入内部操作控制台。

> 具体生成方式可能随服务器配置变化，请联系管理员确认。

---

## 核心物品

### 控制台与核心

| 物品 | 说明 |
|------|------|
| `TARDIS Key` TARDIS 钥匙 | 打开、关闭、锁定和解锁 TARDIS 门 |
| `Sonic Screwdriver` 音速起子 | 博士的随身工具 |
| `Sonic Generator` 音速发生器 | 从控制台配置并生产新的起子 |
| `Stattenheim Remote` | 召唤 TARDIS 在你的位置降落 |

### 配件

| 物品 | 说明 |
|------|------|
| `Fob Watch` 怀表 | TARDIS 配件，时间旅行相关 |
| `Vortex Manipulator` 漩涡操纵器 | 次元跳跃相关功能 |
| `Communicator` 通讯器 | TARDIS 相关通讯 |
| `Sonic Blaster` 音爆枪 | 武器类配件 |

### 能量与化学物品

| 物品 | 说明 |
|------|------|
| `Artron Capacitor` 阿特隆电容器 | 增加 TARDIS 能量存储容量 |
| `Artron Capacitor Storage` | 存放在 Eye of Harmony 房间，扩容能量 |
| `Artron Storage Cell` 阿特隆存储单元 | 存储 Artron Energy |
| `Artron Furnace` 阿特隆熔炉 | 用能量单元作燃料的熔炉，烹饪更快 |
| `Acid Bucket` 酸性桶 | 仅在 Skaro 星球上获得，不可合成 |
| `Acid Battery` 酸性电池 | 裂隙操纵器成分 |

### 电路

| 物品 | 说明 |
|------|------|
| `Chameleon Circuit` 变色电路 | 外观伪装系统 |
| `Dematerialisation Circuit` 解离电路 | 飞行移动核心电路 |
| `Fluid Link` 流体链接 | 飞行所需关键组件 |
| `Stattenheim Circuit` | 召唤相关电路 |

---

## 玩家指令

### 旅行指令

```
/tardistravel [世界] [x] [y] [z]
```

前往指定坐标（可省略 y，让 TARDIS 自动猜测地面高度）。

```
/tardistravel biome <生物群系>
```

前往最近的指定生物群系。

```
/tardistravel cave
```

前往地下洞穴。

```
/tardistravel dest <存档名>
```

前往已保存的目的地。

```
/tardistravel home
```

返回 TARDIS 的家位置。

```
/tardistravel player <玩家名>
```

前往指定玩家位置（需权限）。

```
/tardistravel tpa <玩家名>
```

请求前往指定玩家位置。

```
/tardistravel structure <结构>
```

前往指定结构 / 村庄。

```
/tardistravel costs
```

显示旅行的 Artron Energy 费用。

```
/tardistravel cancel
```

取消当前旅行目的地。

```
/tardistravel stop
```

紧急停止旅行/解离，返回家位置。

### 其他玩家指令

| 指令 | 说明 |
|------|------|
| `/tardistravel home` | 返回 TARDIS 家 |
| `/tardis?` | 获取 TARDIS 命令帮助 |
| `/tardiscall <玩家>` | 请求玩家召唤 TARDIS 到你位置 |
| `/tardissay <语言> <消息>` | 通过通用翻译器发送翻译文本 |
| `/tardisbook <book>` | 获取和阅读 TARDIS 书籍 |
| `/tardisweather <clear/rain/thunder>` | 更改当前世界天气 |
| `/tardisartron <tardis/timelord/combine> <数量>` | 转移 Artron 能量 |
| `/tardisprefs <偏好>` | 设置玩家偏好 |
| `/tardistravel cancel` | 取消旅行 |

---

## 使用 TARDIS

### 开门与登船

- 手持 **TARDIS 钥匙** 右键门，打开/关闭/锁定
- 进入内部空间欣赏"外小内大"的非欧几里得空间
- 内部空间无限扩展，可作为移动基地

### 飞行

飞行需要关键组件：
- **Dematerialisation Circuit（解离电路）**
- **Fluid Links（流体链接）**

通过控制台的物理按钮控制飞行，多种飞行难度和飞行中的危险事件可供选择。

### 召唤 TARDIS

合成 **Stattenheim Remote** 并在方块上使用，TARDIS 会在附近降落。

### 内部空间

- 无限大小的口袋维度
- 可扩展房间和走廊，创建自己的基地
- 多种内部风格：`8th Doctor's Interior`、`4th Doctor's Secondary Interior`、`60's Hartnell Interior`、`War Doctor's DOTD Interior` 等
- 设有 `Eye of Harmony` 房间（和谐之眼），用于存放阿特隆电容器

### 外观伪装

使用 **Chameleon Circuit（变色电路）** 改变 TARDIS 外部伪装形态。

---

## 管理员指令（了解）

| 指令 | 说明 |
|------|------|
| `/tardisgive <玩家> item <物品> <数量>` | 给予玩家 TARDIS 物品 |
| `/tardisgive <玩家> artron <数量>` | 给予玩家 Artron 能量 |
| `/tardisgive <玩家> kit <套装>` | 给予 TARDIS 套装 |
| `/tardisgive <玩家> seed <类型>` | 给予 TARDIS 种子方块 |
| `/tardisgive <玩家> knowledge <配方>` | 授予合成知识 |
| `/tardisgive <玩家> blueprint <蓝图>` | 给予蓝图磁盘 |
| `/tardisconfig reload` | 重载配置 |

---

## 注意事项

- 某些模组（Optifine、区域传送类）可能干扰 TARDIS 的"外小内大"空间，如遇异常请关闭相关模组
- 旅行会消耗 Artron Energy，请注意能量储备
- 飞行时可能遇到危险事件，请谨慎驾驶

---

## 指令速查表

| 功能 | 指令 |
|------|------|
| 帮助 | `/tardis?` |
| 前往坐标 | `/tardistravel [世界] [x] [y] [z]` |
| 前往生物群系 | `/tardistravel biome <名称>` |
| 前往洞穴 | `/tardistravel cave` |
| 前往存档 | `/tardistravel dest <名>` |
| 回家 | `/tardistravel home` |
| 前往玩家 | `/tardistravel player <玩家>` |
| 前往结构 | `/tardistravel structure` |
| 查看费用 | `/tardistravel costs` |
| 取消/停止 | `/tardistravel cancel` / `stop` |
| 天气 | `/tardisweather <天气>` |
| 能量管理 | `/tardisartron <类型> <数量>` |