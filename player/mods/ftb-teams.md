# FTB Teams 队伍系统

FTB Teams 是一个队伍管理模组，支持创建队伍、邀请成员、队伍聊天、领地共享等功能。

---

## 基础操作

### 查看队伍信息

```
/ftbteams info
```

查看自己所在队伍的信息。

```
/ftbteams info <队伍名>
```

查看指定队伍的信息。

### 列出所有队伍

```
/ftbteams list
```

列出服务器上的所有队伍。

```
/ftbteams list parties
```

按队伍类型过滤列表。

---

## 队伍管理

### 创建队伍

```
/ftbteams party create <队伍名>
```

创建一个新队伍，你将成为队长。

> **注意**：你需要当前不在任何队伍中才能创建新队伍。

### 加入队伍

```
/ftbteams party join <队伍名>
```

加入指定队伍。如果队伍设置了"允许自由加入"，可以直接加入；否则需要队长邀请。

### 邀请玩家

```
/ftbteams party invite <玩家名>
```

邀请玩家加入你的队伍（需要队长权限）。

被邀请的玩家会收到邀请通知，可以选择接受或拒绝。

### 拒绝邀请

```
/ftbteams party deny_invite <队伍名>
```

拒绝指定队伍的邀请。

### 踢出队员

```
/ftbteams party kick <玩家名>
```

将指定玩家踢出队伍（需要队长权限）。

### 离开队伍

```
/ftbteams party leave
```

退出当前队伍。

> **注意**：如果你是队长且队伍还有其他成员，需要先转让队长才能离开。

### 转让队长

```
/ftbteams party transfer_ownership <玩家名>
```

将队长职位转让给指定队员（需要队长权限）。

---

## 队伍聊天

```
/ftbteams msg <消息内容>
```

向队伍内所有成员发送消息。

> **提示**：可以在聊天设置中配置队伍聊天的快捷键或前缀。

---

## 结盟系统

### 添加盟友

```
/ftbteams party allies add <玩家名>
```

与指定玩家/队伍结盟。

### 取消结盟

```
/ftbteams party allies remove <玩家名>
```

取消与指定玩家/队伍的结盟关系。

### 列出盟友

```
/ftbteams party allies list
```

查看当前的盟友列表。

---

## 队伍设置

### 修改自己队伍的设置

```
/ftbteams party settings <属性> <值>
```

修改所在队伍的属性。

### 常见设置属性

| 属性 | 说明 | 示例值 |
|------|------|--------|
| `ftbteams:color` | 队伍颜色 | `blue`, `red`, `green` |
| `ftbteams:description` | 队伍描述 | 任意文本 |
| `ftbteams:display_name` | 队伍显示名称 | 任意文本 |
| `ftbteams:free_to_join` | 是否允许自由加入 | `true` / `false` |

### 示例

```
/ftbteams party settings ftbteams:color blue
/ftbteams party settings ftbteams:free_to_join true
/ftbteams party settings ftbteams:description 我们的队伍
```

---

## 队伍共享内容

加入队伍后，以下内容会与队员共享：

| 功能 | 说明 |
|------|------|
| **领地** | FTB Chunks 领地对所有队员开放 |
| **任务** | FTB Quests 部分任务进度共享 |
| **聊天** | 队伍内部聊天频道 |
| **盟友** | 队伍结盟关系共享 |

---

## 指令速查表

| 操作 | 指令 |
|------|------|
| 创建队伍 | `/ftbteams party create <名字>` |
| 加入队伍 | `/ftbteams party join <名字>` |
| 邀请玩家 | `/ftbteams party invite <玩家>` |
| 踢出玩家 | `/ftbteams party kick <玩家>` |
| 离开队伍 | `/ftbteams party leave` |
| 转让队长 | `/ftbteams party transfer_ownership <玩家>` |
| 队伍聊天 | `/ftbteams msg <消息>` |
| 队伍信息 | `/ftbteams info` |
| 队伍列表 | `/ftbteams list` |
| 添加盟友 | `/ftbteams party allies add <玩家>` |
| 队伍设置 | `/ftbteams party settings <属性> <值>` |
