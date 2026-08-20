# 权限配置

本服使用 **FTB Ranks** 管理权限等级与权限节点。本节介绍等级创建、权限分配和查询。

---

## 等级基础操作

### 创建等级

```
/ftbranks create <等级名> <power>
```

创建新等级。`name` 为等级名称，`power` 为等级强度（数字，越大权限越高，用于覆盖时优先级比较）。

### 删除等级

```
/ftbranks delete <等级>
```

删除指定等级，**不可撤销**。

### 重载配置

```
/ftbranks reload
```

重载 `ranks.snbt` 和 `players.snbt`。请查看服务端日志确认是否有错误。

### 列出所有等级

```
/ftbranks list_all_ranks
```

列出当前定义的所有等级。

---

## 玩家与等级

### 给玩家添加等级

```
/ftbranks add <玩家> <等级>
```

支持实体选择器，例如：

```
/ftbranks add @p VIP
/ftbranks add Steve Admin
/ftbranks add @a default
```

### 移除玩家的等级

```
/ftbranks remove <玩家> <等级>
```

```
/ftbranks remove Steve VIP
```

### 查询玩家的等级

```
/ftbranks list_ranks_of <玩家>
```

### 查询拥有某等级的玩家

```
/ftbranks list_players_with <等级>
```

---

## 权限节点

### 添加权限节点

```
/ftbranks node add <等级> <节点> <值>
```

### 移除权限节点

```
/ftbranks node remove <等级> <节点>
```

### 列出等级的所有节点

```
/ftbranks node list <等级>
```

### 常见权限节点示例

| 节点 | 说明 | 示例值 |
|------|------|--------|
| `ftbranks:op` | 给予 OP 权限 | `true` / `false` |
| `command.<指令>` | 授予某指令权限 | `true` |
| `ftbchunks.max_chunks_claimed` | 领地申领上限 | 数字 |
| `ftbchunks.max_chunks_loaded` | 强制加载上限 | 数字 |
| `ftbquests.editing_mode` | 任务编辑权限 | `true` / `false` |

> 具体可用节点名请运行 `/ftbranks refresh_readme` 生成说明文件后查看。

---

## 等级条件

### 设置等级条件

```
/ftbranks condition <等级> <值>
```

简单条件名，或高级代码块。

### 清除条件

```
/ftbranks condition <等级> ""
```

---

## 查看等级详情

```
/ftbranks show_rank <等级>
```

显示指定等级的配置信息。

---

## 生成指令说明文档

```
/ftbranks refresh_readme
```

重新生成 `serverconfig/ftbranks/README.txt`，其中列出了当前服务器所有已注册指令对应的命令节点，便于配置权限。

---

## 权限文件

权限保存在服务器配置目录：

```
serverconfig/ftbranks/ranks.snbt    # 等级定义
serverconfig/ftbranks/players.snbt  # 玩家-等级映射
```

> 修改文件后需执行 `/ftbranks reload` 生效。

---

## 建议的等级体系

| 等级 | power | 说明 |
|------|-------|------|
| default | 0 | 新玩家默认等级，基础权限 |
| player | 1 | 正式玩家，更多领地上限 |
| vip | 5 | 付费/奖励玩家，更多特权 |
| admin | 100 | 管理员权限（含 OP） |

> 具体配置以服务器实际需求为准。