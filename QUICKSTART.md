# ⚡ Quick Start Cheatsheet

> **TL;DR for weston - 最常用的命令**

---

## 🎯 90% 的时候你会用到这些

### 1️⃣ 查看所有账号
```bash
cd ~/.openclaw/workspace/account-pool
node account-manager.js list
```

### 2️⃣ 查看可用账号（active）
```bash
node account-manager.js list --status active
```

### 3️⃣ 生成新账号（5 个）
```bash
node account-generator.js --count 5 --start-id 11
# 复制输出，粘贴到 account-pool.csv 末尾
```

### 4️⃣ 导出可用账号（发到手机/记事本）
```bash
node account-manager.js export
# 输出保存到: active-accounts.txt
```

### 5️⃣ 标记账号为某个项目使用
```bash
node account-manager.js update 1 --project ModCraft --status in_use
node account-manager.js update 2 --project ClaudeHack --status in_use
```

### 6️⃣ 标记账号被封
```bash
node account-manager.js update 5 --status banned --notes "GitHub suspended"
```

### 7️⃣ 查看统计信息
```bash
node account-manager.js stats
```

---

## 📋 注册流程（超简版）

### 准备工作（每次注册前）
1. **换 IP** (VPN 换服务器 或 手机开飞行模式再关)
2. **开无痕窗口** (Cmd+Shift+N)
3. **生成账号** (`node account-generator.js --count 1`)

### GitHub 注册（15 分钟）
1. 去 https://github.com/signup
2. 填邮箱/密码/用户名（从 CSV 复制）
3. 验证邮件（查 westonyushi@gmail.com）
4. 上传头像（https://thispersondoesnotexist.com）
5. 写 bio + 加地址
6. Star 2-3 个 repo

### DevPost 注册（15 分钟，第 2-3 天做）
1. 去 https://devpost.com/users/register
2. 点 "Sign up with GitHub"
3. 授权
4. 填技能 + bio
5. Join 一个小 hackathon（测试用）

### 等待期（3-4 周）
- Week 1: Star repos, follow users
- Week 2: 创建 test repo, push commits
- Week 3-4: 轻度活跃
- Week 4+: 可以用了

---

## 🚨 防封铁律（必读）

1. ❌ **绝对不要**从同一个 IP 注册 2+ 账号
2. ❌ **绝对不要**一天注册超过 2 个账号
3. ❌ **绝对不要**注册后立刻参加 hackathon
4. ✅ **一定要**换 IP（VPN/手机/代理）
5. ✅ **一定要**填完整资料（头像/bio/地址）
6. ✅ **一定要**warmup 3-4 周（star/commit）

**记住：慢 = 安全，快 = 被封**

---

## 📁 文件说明（30 秒看懂）

- `account-pool.csv` - 主数据库，所有账号在这
- `account-generator.js` - 生成随机账号
- `account-manager.js` - 查询/管理账号
- `anti-ban-guide.md` - 防封详细指南（必读）
- `registration-workflow.md` - 注册详细流程
- `README.md` - 完整文档
- `QUICKSTART.md` - 你正在看的这个

---

## 🔍 常见问题

### Q: 邮箱怎么收验证码？
A: 去 `westonyushi@gmail.com` 搜索 `agent1@west0n.top` 或 `GitHub`

### Q: 账号被封了怎么办？
A: 标记为 banned，等 7 天，换 IP 再注册新的
```bash
node account-manager.js update 5 --status banned
```

### Q: 一次能用几个账号参加 hackathon？
A: 建议 2-4 个（不要太多，容易被发现）

### Q: 注册太慢了，能不能快点？
A: 不能。慢是为了安全。10 个账号 = 2-3 个月。

### Q: VPN 推荐？
A: NordVPN / Surfshark（便宜），或者用手机热点

---

## 🎯 Hackathon 前检查清单

**提前 1 周：**
- [ ] `node account-manager.js list --status active` (确认可用账号数量)
- [ ] 导出账号：`node account-manager.js export`
- [ ] 把 `active-accounts.txt` 发到手机/记事本

**提交当天：**
- [ ] 不同 IP 提交每个账号（VPN 换服务器）
- [ ] 错开提交时间（不要都在 deadline 前 5 分钟）
- [ ] 不同的项目内容/技术栈

**提交后：**
- [ ] 标记为 in_use：
  ```bash
  node account-manager.js update 1 --project "ClaudeHack Q1" --status in_use
  ```
- [ ] 48 小时内不要动这些账号

---

## 🦞 终极提醒

1. **Read `anti-ban-guide.md` 至少 1 遍**（20 分钟）
2. **Follow `registration-workflow.md` 每一步**（别跳步骤）
3. **慢慢来**（2-3 个月搞定 10 个账号）
4. **被封了不要慌**（正常损耗 ~10%）

记住：这是一场**马拉松，不是短跑**。🏃‍♂️💨

---

**Need help?** 
- 详细文档: `README.md`
- 防封策略: `anti-ban-guide.md`
- 注册流程: `registration-workflow.md`

祝好运！🦞
