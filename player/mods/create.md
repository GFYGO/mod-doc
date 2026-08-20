# Create 机械动力模组

Create 是一个以旋转动力为核心的科技模组，提供了丰富的自动化机器、物流系统和移动构造。

---

## 核心机制

### 动力系统

Create 的动力核心是 **旋转力**，由两个参数决定：

| 参数 | 全称 | 说明 |
|------|------|------|
| **SU** | Stress Units（应力单位） | 机械网络的"能量预算"。发电机提供 SU，机器消耗 SU。总消耗超过容量时网络会停止运行（Overstressed）。 |
| **RPM** | Revolutions Per Minute（转速） | 旋转部件的转速，默认上限为 256 RPM。 |

### 主要动力源

| 动力源 | 英文名称 | 说明 |
|--------|----------|------|
| 水车 | `create:water_wheel` | 利用水流产生旋转动力 |
| 大风车 | `create:windmill_sail` | 利用风力产生旋转动力 |
| 蒸汽机 | `create:steam_engine` | 利用蒸汽产生旋转动力 |

### 动力传输部件

| 部件 | 英文名称 | 功能 |
|------|----------|------|
| 轴 | `create:shaft` | 直线传递旋转动力 |
| 小齿轮 | `create:cogwheel` | 改变传动方向，配合大齿轮变速 |
| 大齿轮 | `create:large_cogwheel` | 与小齿轮配合改变传动比 |
| 垂直齿轮箱 | `create:vertical_gearbox` | 垂直方向转换动力 |
| 链式输送机 | `create:chain_conveyor` | 链式动力传输 |

### 测量仪表

| 仪表 | 英文名称 | 功能 |
|------|----------|------|
| 转速表 | `create:speedometer` | 显示当前旋转速度（RPM） |
| 应力计 | `create:stressometer` | 显示应力使用情况 |

> **提示**：戴上工程师护目镜（`create:goggles`）可以直接看到机械组件的应力需求和转速。

---

## 主要物品列表

### 基础材料

| 英文名称 (Registry Name) | 中文名称 | 用途 |
|--------------------------|----------|------|
| `create:raw_zinc` | 粗锌 | 基础矿石原料 |
| `create:zinc_ingot` | 锌锭 | 与铜锭合成黄铜锭 |
| `create:brass_ingot` | 黄铜锭 | 黄铜组件与结构件的基础材料 |
| `create:andesite_alloy` | 安山合金 | 早期核心金属材料 |
| `create:copper_sheet` | 铜板 | 由铜锭压制而成 |
| `create:brass_sheet` | 黄铜板 | 由黄铜锭压制而成 |
| `create:iron_sheet` | 铁板 | 由铁锭压制而成 |
| `create:rose_quartz` | 玫瑰石英 | 高级配方材料 |
| `create:polished_rose_quartz` | 抛光玫瑰石英 | 精密机械配方材料 |

### 加工材料

| 英文名称 (Registry Name) | 中文名称 | 用途 |
|--------------------------|----------|------|
| `create:crushed_raw_iron` | 粉碎铁矿石 | 粉碎后产物，可熔炼或水洗 |
| `create:crushed_raw_gold` | 粉碎黄金矿石 | 粉碎后产物，可熔炼或水洗 |
| `create:crushed_raw_copper` | 粉碎铜矿石 | 粉碎后产物 |
| `create:crushed_raw_zinc` | 粉碎锌矿石 | 粉碎后产物 |
| `create:wheat_flour` | 小麦粉 | 磨粉产物，用于烘焙 |
| `create:dough` | 面团 | 烘焙材料 |
| `create:experience_nugget` | 经验粒 | 消耗后转化为经验 |

### 加工机械

| 英文名称 (Registry Name) | 中文名称 | 功能 |
|--------------------------|----------|------|
| `create:millstone` | 磨石 | 将材料磨成粉，如小麦→小麦粉 |
| `create:mechanical_press` | 机械压板 | 将锭压成板，压实/打包配方 |
| `create:mechanical_mixer` | 机械搅拌机 | 混合配方、酿造配方 |
| `create:mechanical_drill` | 机械钻头 | 钻取方块，自动化开采 |
| `create:mechanical_saw` | 机械锯 | 切割木材、甘蔗等 |
| `create:deployer` | 部署器 | 主动放置或破坏方块 |
| `create:mechanical_arm` | 机械臂 | 抓取并搬运物品 |
| `create:mechanical_pump` | 机械泵 | 泵送流体 |
| `create:encased_fan` | 包裹风扇 | 气流处理物品，冷却熔岩等 |

### 物流系统

| 英文名称 (Registry Name) | 中文名称 | 功能 |
|--------------------------|----------|------|
| `create:mechanical_belt` | 机械皮带 | 传送带，水平搬运物品 |
| `create:stock_link` | 库存链接 | 创建物流网络 |
| `create:package` | 包裹 | 物流网络运输载体 |
| `create:link_controller` | 链接控制器 | 远程控制物流 |
| `create:filter` | 过滤器 | 物品过滤 |
| `create:list_filter` | 列表过滤器 | 列表方式过滤 |
| `create:attribute_filter` | 属性过滤器 | 按属性过滤 |
| `create:shopping_list` | 购物清单 | 物流请求/自动取回 |

### 核心零件

| 英文名称 (Registry Name) | 中文名称 | 功能 |
|--------------------------|----------|------|
| `create:precision_mechanism` | 精密机械 | 高级机器所需零件 |
| `create:electron_tube` | 电子管 | 精密机械相关组件 |
| `create:brass_hand` | 黄铜手 | 机械臂等高级机构组件 |
| `create:chromatic_compound` | 色相化合物 | 精致机械高级材料 |
| `create:shadow_steel` | 暗影钢 | 精致机械高级材料 |
| `create:refined_radiance` | 精制光辉 | 精致机械高级材料 |

### 工具与装备

| 英文名称 (Registry Name) | 中文名称 | 功能 |
|--------------------------|----------|------|
| `create:wrench` | 扳手 | 旋转、拆卸机械组件 |
| `create:goggles` | 工程师护目镜 | 查看应力需求和转速 |
| `create:extendo_grip` | 延长钳 | 远程抓取物品 |
| `create:sand_paper` | 砂纸 | 抛光打磨方块 |
| `create:symmetry_wand` | 对称魔杖 | 对称放置结构 |
| `create:super_glue` | 强力胶 | 将方块粘在移动构造上（耐久99） |
| `create:clipboard` | 剪贴板 | 复制粘贴结构/配方 |
| `create:potato_cannon` | 土豆炮 | 发射马铃薯或烟雾弹 |
| `create:blueprint` | 蓝图 | 记录或规划结构 |
| `create:crafting_blueprint` | 合成蓝图 | 记录合成配方 |

### 潜水装备

| 英文名称 (Registry Name) | 中文名称 | 功能 |
|--------------------------|----------|------|
| `create:copper_diving_helmet` | 铜制潜水头盔 | 铜制潜水头盔 |
| `create:copper_backtank` | 铜制潜水气瓶 | 铜制潜水呼吸装备 |
| `create:netherite_diving_helmet` | 下界合金潜水头盔 | 高级潜水头盔 |
| `create:netherite_backtank` | 下界合金潜水气瓶 | 防火潜水呼吸装备 |

### 燃料物品

| 英文名称 (Registry Name) | 中文名称 | 燃烧时间 |
|--------------------------|----------|----------|
| `create:cardboard` | 纸板 | 1000 tick |
| `create:blaze_cake` | 烈焰蛋糕 | 6400 tick |
| `create:creative_blaze_cake` | 创造烈焰蛋糕 | 无限（创造模式） |

---

## 移动构造 (Contraption)

移动构造是 Create 的核心玩法，用强力胶将方块粘在移动组件上整体移动。

| 组件 | 英文名称 | 移动方式 |
|------|----------|----------|
| 机械轴承 | `create:mechanical_bearing` | 旋转移动 |
| 机械活塞 | `create:mechanical_piston` | 线性移动 |
| 绳索滑轮 | `create:rope_pulley` | 垂直移动 |
| 矿车连接器 | `create:minecart_coupling` | 连接矿车移动 |

---

## 常用操作

- 手持 **扳手** 右键点击机械组件可旋转或拆卸
- 手持 **工程师护目镜** 可查看应力和转速信息
- 手持 **强力胶** 右键方块将其粘到移动构造上
- 手持 **剪贴板** 可复制和粘贴结构
- 按 **Ponder** 相关按键可查看组件的动画教程

---

## 进阶学习

Create 的内容非常丰富，建议通过以下方式深入学习：

1. **Ponder 系统**：游戏内自带的交互式教程，用扳手右键点击机器或通过手册查看
2. **JEI 查询**：在 JEI 中搜索 Create 物品查看配方
3. **任务系统**：通过 FTB Quests 完成任务学习基础玩法
