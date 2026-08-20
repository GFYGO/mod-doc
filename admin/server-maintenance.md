# 服务器维护

面向 2核2GiB 小型服务器的日常维护、性能优化与故障处理指南。

---

## 软硬件约束

- **CPU**：2 核
- **内存**：2 GiB
- 服务器规模有限，务必克制资源消耗

> 所有安全与性能设计都以"别让服务器变卡"为第一原则。

---

## 日常维护清单

### 每日

- [ ] 查看服务器日志，检查异常报错
- [ ] 监控玩家数量与 TPS（延迟）
- [ ] 确认自动备份正常生成

### 每周

- [ ] 检查磁盘占用，清理过期备份
- [ ] 检查长时间离线的玩家/过期领地
- [ ] 查看机器运行状况（是否存在卡服机器）

### 每次改动前

- [ ] `/backup start <改动说明>` 手动备份
- [ ] 记录改动内容与时间

---

## 性能优化要点

### 有效负载的关注点

| 负载来源 | 优化建议 |
|----------|----------|
| 机械动力大型机器 | 限制高频机器数量，避免大型 Contraption |
| 大量实体 | 清理堆积实体、刷怪塔限制 |
| 强制加载区块 | FTB Chunks 强制加载会持续耗资源，定期清理 |
| 红石高频电路 | 限制高频红石装置 |
| Item 掉落 | 及时清理掉落物物品实体 |
| 自动备份 | 避免在高峰时段执行大体积备份 |

### 内存管理

- 根据服务器规模合理分配 Xmx/Xms，2G 内存下建议分配 1024MB-1536MB 给服务端
- 避免在 1.20.1 + Create 上过度分配导致物理内存不足

### 常用排查指令

通过聊天或控制台输入：

```
/tps
```

查看服务器 TPS（≥20 为健康，<15 需排查）。

```
/memory
```

查看内存使用（如安装了对应 mod，部分整合包含此指令）。

---

## 队伍与领地管理

### 强制解散队伍（FTB Teams）

```
/ftbteams force-disband <队伍名>
```

### 领地管理（FTB Chunks）

```
/ftbchunks admin bypass_protection     # 绕过领地保护操作
/ftbchunks admin unclaim_everything    # 取消所有领地区块
/ftbchunks admin unload_everything     # 卸载所有强制加载区块
/ftbchunks admin view_loaded_chunks    # 查看所有已加载区块
```

> 谨慎使用 `unclaim_everything` / `unload_everything`，会大规模影响玩家领地。

### 调整玩家领地上限

```
/ftbchunks admin extra_claim_chunks <玩家> add <数量>
/ftbchunks admin extra_claim_chunks <玩家> set <数量>
/ftbchunks admin extra_force_load_chunks <玩家> add <数量>
```

---

## 任务管理（FTB Quests）

### 重载任务配置

```
/ftbquests reload
```

### 管理玩家进度

```
/ftbquests change_progress <玩家> reset-all     # 重置全部进度
/ftbquests change_progress <玩家> complete-all  # 完成全部进度
/ftbquests change_progress <玩家> complete <任务ID>
/ftbquests block_rewards true <玩家>            # 阻止领取奖励
/ftbquests locked true <玩家>                   # 锁定任务书
/ftbquests pause_progression true <玩家>        # 暂停进度
/ftbquests editing_mode true <玩家>             # 开启编辑模式
```

---

## 商店与经济管理（FutureShop）

### 重载商店配置

```
/shopadmin reload
```

### 铸币审计

```
/shopadmin coinaudit
```

检查每个玩家的活跃和已消费铸币。

### 促销设置

```
/shopadmin promo set <物品> <参数>   # 设置促销
/shopadmin promo clear <物品>        # 清除促销
```

---

## 枪械维护

```
/tacz reload
```

自定义枪械包无法正常加载时，重新加载枪械包。

---

## 灾难恢复

### TPS 过低 / 卡服

1. 立即备份（若可能）
2. 找到卡服源头（大型机器、疯狂实体、高频红石）
3. 拆除/清理异常内容
4. 必要时回滚到卡服前备份

### 玩家数据异常

- 优先通过模组指令修复（重生次数、任务进度等）
- 严重时回滚对应玩家数据

### 世界损坏

1. `/backup start` 若还能操作
2. 关闭服务器
3. 用最近的正常备份恢复世界
4. 重启验证

---

## 安全提醒

- 只对值得信任的成员授予 OP / admin 等级
- 监控经济系统，防止刷钱行为
- 定期检查是否有玩家滥用领地和权限