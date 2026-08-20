# 管理指令总览

本页汇总所有模组的管理员/OP 指令，便于快速检索。指令按模组分类，详见对应文档。

---

## Minecraft 原版

| 指令 | 说明 |
|------|------|
| `/give <玩家> <物品> <数量>` | 给予物品 |
| `/tp <玩家> <目标>` | 传送 |
| `/gamemode <模式> <玩家>` | 设置游戏模式 |
| `/ban <玩家> <理由>` | 封禁 |
| `/kick <玩家> <理由>` | 踢出 |
| `/broadcast <消息>` | 广播 |
| `/op <玩家>` / `/deop <玩家>` | 授予/移除 OP |
| `/save-all` | 手动保存世界 |

---

## FTB Backups（备份）

| 指令 | 说明 |
|------|------|
| `/backup start <名称>` | 手动创建备份 |
| `/backup snapshot` | 创建受保护快照 |
| `/backup size` | 查看备份大小 |
| `/backup time` | 查看下次备份时间 |

详见[备份管理](backup-management.md)。

---

## FTB Ranks（权限）

| 指令 | 说明 |
|------|------|
| `/ftbranks create <等级> <power>` | 创建等级 |
| `/ftbranks delete <等级>` | 删除等级 |
| `/ftbranks add <玩家> <等级>` | 分配等级 |
| `/ftbranks remove <玩家> <等级>` | 移除等级 |
| `/ftbranks list_all_ranks` | 列出所有等级 |
| `/ftbranks list_ranks_of <玩家>` | 查看玩家等级 |
| `/ftbranks list_players_with <等级>` | 查看等级玩家 |
| `/ftbranks node add/remove/list <等级> <节点> <值>` | 管理权限节点 |
| `/ftbranks condition <等级> <值>` | 设置条件 |
| `/ftbranks show_rank <等级>` | 查看等级配置 |
| `/ftbranks reload` | 重载配置 |
| `/ftbranks refresh_readme` | 生成指令说明 |

详见[权限配置](permissions.md)。

---

## FTB Quests（任务）

| 指令 | 说明 |
|------|------|
| `/ftbquests reload` | 重载任务配置 |
| `/ftbquests change_progress <玩家> complete <任务ID>` | 完成指定任务 |
| `/ftbquests change_progress <玩家> reset-all` | 重置全部进度 |
| `/ftbquests change_progress <玩家> complete-all` | 完成全部进度 |
| `/ftbquests block_rewards <true/false> <玩家>` | 阻止/恢复领奖 |
| `/ftbquests locked <true/false> <玩家>` | 锁定/解锁任务书 |
| `/ftbquests pause_progression <true/false> <玩家>` | 暂停/恢复进度 |
| `/ftbquests editing_mode <true/false> <玩家>` | 开启/关闭编辑模式 |
| `/ftbquests clear_item_display_cache` | 清除物品显示缓存 |
| `/ftbquests delete_empty_reward_tables` | 清理空奖励表 |
| `/ftbquests open_book` | 打开任务书 |

---

## FTB Teams（队伍）

| 指令 | 说明 |
|------|------|
| `/ftbteams server <create/delete/settings>` | 管理服务器队伍 |
| `/ftbteams force-disband <队伍>` | 强制解散队伍 |

---

## FTB Chunks（领地）

| 指令 | 说明 |
|------|------|
| `/ftbchunks admin bypass_protection` | 绕过领地保护 |
| `/ftbchunks admin unclaim_everything` | 取消所有领地 |
| `/ftbchunks admin unload_everything` | 卸载所有强制加载 |
| `/ftbchunks admin view_loaded_chunks` | 查看已加载区块 |
| `/ftbchunks admin extra_claim_chunks <玩家> add/set <数量>` | 调整领地上限 |
| `/ftbchunks admin extra_force_load_chunks <玩家> add/set <数量>` | 调整加载上限 |

---

## FutureShop（商店）

| 指令 | 说明 |
|------|------|
| `/shopadmin reload` | 重载商店配置 |
| `/shopadmin coinaudit` | 铸币审计 |
| `/shopadmin promo set <物品>` | 设置促销 |
| `/shopadmin promo clear <物品>` | 清除促销 |

---

## New TARDIS（时间机器）

| 指令 | 说明 |
|------|------|
| `/tardisgive <玩家> item <物品> <数量>` | 给予 TARDIS 物品 |
| `/tardisgive <玩家> artron <数量>` | 给予 Artron 能量 |
| `/tardisgive <玩家> kit <套装>` | 给予套装 |
| `/tardisgive <玩家> seed <类型>` | 给予种子方块 |
| `/tardisgive <玩家> knowledge/recipes <配方>` | 授予知识/配方 |
| `/tardisgive <玩家> blueprint <蓝图>` | 给予蓝图 |
| `/tardisgive <玩家> system-upgrade` | 给予系统升级 |
| `/tardisconfig reload` | 重载配置 |

---

## 重生模组

| 指令 | 说明 |
|------|------|
| `/regen add <玩家> <数量>` | 给予重生次数 |
| `/regen set <玩家> <数量>` | 设置重生次数 |
| `/regen trigger <玩家>` | 强制重生 |
| `/regen bypass on/off` | 切换无等待 |
| `/regen reset <玩家>` | 重置时间领主状态 |

---

## 枪械（TaCZ）

| 指令 | 说明 |
|------|------|
| `/tacz reload` | 重载枪械包 |

---

## 维护速查

| 场景 | 指令 |
|------|------|
| 手动备份 | `/backup start <名称>` |
| 查看 TPS | `/tps` |
| 重载权限 | `/ftbranks reload` |
| 重载任务 | `/ftbquests reload` |
| 重载商店 | `/shopadmin reload` |

---

## 修改权限指引

改配置文件（ranks.snbt、任务文件、商店目录等）后需要执行对应重载指令；修改备份相关则按备份恢复流程。所有重要改动前先备份。