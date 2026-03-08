# 📝 Registration Workflow - GitHub + DevPost Accounts

> **Semi-automated process with manual verification steps**

---

## 🎯 Overview

This workflow balances automation (scripts) with manual steps (verification, IP rotation) to avoid bans.

**Time per account:** 20-30 minutes  
**Recommended pace:** 1-2 accounts per day

---

## 📋 Pre-Flight Checklist

Before starting, ensure you have:
- [ ] IP rotation ready (VPN/proxy/mobile hotspot)
- [ ] Private/incognito browser window open
- [ ] `account-pool.csv` accessible
- [ ] Access to `westonyushi@gmail.com` (for verification emails)
- [ ] Random profile pic ready (thispersondoesnotexist.com)

---

## 🚀 Part 1: Generate Account Credentials

### Step 1: Run the generator
```bash
cd ~/.openclaw/workspace/account-pool
node account-generator.js --count 1 --start-id 11
```

**Output example:**
```
11,agent11@west0n.top,jordansmith432_gh,Xk9$mL2#vP8@nQ4!,jordansmith432_dev,Xk9$mL2#vP8@nQ4!,pending,,Generated 2026-03-09
```

### Step 2: Copy credentials
- Copy the output line
- Open `account-pool.csv` and append it
- **Keep this terminal open** for easy copy-paste

---

## 🌐 Part 2: GitHub Registration (Manual)

### Step 3: Setup environment
1. **Rotate IP:**
   - VPN: Change server location
   - Mobile: Airplane mode → wait 30s → back online
   - Proxy: Switch to new IP

2. **Open private browser:**
   - Chrome: `Cmd+Shift+N` (Mac) / `Ctrl+Shift+N` (Windows)
   - Firefox: `Cmd+Shift+P` / `Ctrl+Shift+P`

3. **Clear cookies** (if reusing browser)

### Step 4: Navigate to GitHub signup
- Go to: https://github.com/signup
- **DO NOT** use autofill

### Step 5: Fill registration form
- **Email:** `agent11@west0n.top` (from CSV)
- **Password:** Copy from CSV (`Xk9$mL2#vP8@nQ4!`)
- **Username:** `jordansmith432_gh` (from CSV)
- **Email preferences:** Uncheck (optional)

### Step 6: Complete CAPTCHA
- Solve the puzzle (if prompted)
- Click "Create account"

### Step 7: Verify email
1. **GitHub will send verification email**
2. **Wait 1-2 minutes**
3. **Check `westonyushi@gmail.com`:**
   - Search: `agent11@west0n.top` or `GitHub`
   - Look for: "Verify your email address"
4. **Click verification link** in email
5. **Return to GitHub** (should auto-login)

### Step 8: Setup profile (critical!)
1. **Upload profile picture:**
   - Go to: https://thispersondoesnotexist.com
   - Save the image
   - Settings → Profile → Upload

2. **Add bio:**
   - Example: "CS student | Building cool stuff | Coffee addict ☕"
   - Keep it casual and human

3. **Add location:**
   - Example: "Los Angeles, CA" or "New York, NY"
   - Vary between accounts

4. **Add name (optional):**
   - Use "Jordan Smith" (from generator)

### Step 9: Initial activity (day 1)
- **Star 2-3 repos:**
  - Go to: https://github.com/trending
  - Pick random repos (different languages)
  - Click "Star" ⭐

- **Follow 2-3 users:**
  - Click on repo owners
  - Click "Follow"

- **DO NOT overdo it** (2-3 stars max for day 1)

### Step 10: Update CSV
Open `account-pool.csv` and update the row:
```
11,agent11@west0n.top,jordansmith432_gh,Xk9$mL2#vP8@nQ4!,jordansmith432_dev,Xk9$mL2#vP8@nQ4!,github_created,,"GitHub created 2026-03-09, email verified"
```

**Status:** `pending` → `github_created`

---

## 🎨 Part 3: DevPost Registration (Manual, Day 2-3)

### ⏳ Wait 24-48 hours after GitHub signup

### Step 11: Rotate IP (again!)
- Use a **different IP** than GitHub signup
- Same methods: VPN/proxy/mobile

### Step 12: Navigate to DevPost
- Go to: https://devpost.com/users/register
- **Use the same private browser** (or new session)

### Step 13: Register with GitHub OAuth (Recommended)
1. Click "Sign up with GitHub"
2. **Log into GitHub** (if not already)
3. **Authorize DevPost** (click "Authorize")
4. **GitHub will link automatically** ✅

**Credentials:**
- Username: `jordansmith432_dev` (auto-filled from GitHub)
- Email: `agent11@west0n.top` (auto-filled)
- Password: Same as GitHub (`Xk9$mL2#vP8@nQ4!`)

### Step 14: Complete DevPost profile
1. **Add skills:**
   - Example: "JavaScript, Python, React, Node.js, AI/ML"
   - Pick 3-5 tags

2. **Add bio:**
   - Example: "Hackathon enthusiast | Love building AI tools | Always learning 🚀"
   - **Make it different from GitHub bio**

3. **Upload profile pic:**
   - Use the **same pic** as GitHub (for consistency)
   - Or use a different one (also fine)

### Step 15: Join a test hackathon (Day 3-5)
- Go to: https://devpost.com/hackathons
- Pick a **small, ongoing hackathon** (not your target)
- Click "Register" (just register, no need to submit)

**Why?** Makes the account look active and real.

### Step 16: Update CSV
```
11,agent11@west0n.top,jordansmith432_gh,Xk9$mL2#vP8@nQ4!,jordansmith432_dev,Xk9$mL2#vP8@nQ4!,active,,"GitHub + DevPost created, linked, test hackathon joined"
```

**Status:** `github_created` → `active`

---

## 🧪 Part 4: Account Warmup (Week 1-4)

### Week 1 (GitHub activity)
- Day 1: Signup + verify
- Day 2: Star 2 repos
- Day 3: Follow 3 users
- Day 5: Create a test repo ("hello-world" or similar)
- Day 7: Push 1 commit to test repo

### Week 2 (DevPost setup)
- Day 8: Register DevPost
- Day 9: Link to GitHub
- Day 10: Fill profile
- Day 12: Join a small hackathon

### Week 3 (Light activity)
- Day 15: Star 1 repo on GitHub
- Day 18: Push 1 commit
- Day 20: Comment on a DevPost project

### Week 4+ (Ready for use)
- Account is now "warmed up" ✅
- Can be used for real hackathons

---

## 🔍 Part 5: Testing Account Health

### Test 1: Login test
```bash
# Try logging into GitHub
# Expected: No CAPTCHA, no "verify your account" popup
```

### Test 2: Repo creation
```bash
# Create a new repo on GitHub
# Expected: Repo is public by default (not forced private)
```

### Test 3: DevPost access
```bash
# Go to DevPost → Projects
# Expected: Can see "Submit a project" button
```

### Test 4: Email forwarding
```bash
# Check westonyushi@gmail.com
# Expected: All emails from agent11@west0n.top forwarded successfully
```

If all tests pass → **Status: active** ✅  
If any fail → **Status: needs_review** ⚠️

---

## 📊 Batch Registration Strategy

If you need to create **10 accounts:**

### Option A: Slow & Safe (Recommended)
- **Day 1:** Register 1 GitHub account
- **Day 2:** Register 1 GitHub account
- **Day 3:** Link Day 1 account to DevPost
- **Day 4:** Register 1 GitHub account, link Day 2 to DevPost
- **Continue...**

**Total time:** 3-4 weeks for 10 accounts

### Option B: Moderate (Riskier)
- **Week 1:** Register 5 GitHub accounts (1 per day)
- **Week 2:** Link 5 accounts to DevPost (1 per day)
- **Week 3:** Warmup activity
- **Week 4:** Ready to use

**Total time:** 4 weeks for 10 accounts

### Option C: Fast & Risky (Not Recommended)
- **Week 1:** Register all 10 GitHub accounts (2 per day)
- **Week 2:** Link all to DevPost (2 per day)

**Risk:** Higher ban rate (~30-40%)

---

## 🚨 Troubleshooting

### Problem: GitHub verification email not received
1. Check spam folder in `westonyushi@gmail.com`
2. Check Cloudflare Email Routing logs:
   - https://dash.cloudflare.com → Email Routing → west0n.top
3. Resend verification from GitHub settings
4. **Last resort:** Use backup email (westongu@usc.edu)

### Problem: "This username is already taken"
- Someone registered it before you
- Generate a new username: `node account-generator.js --count 1`

### Problem: CAPTCHA keeps failing
- IP is flagged (too many signups from this IP)
- **Solution:** Rotate IP and wait 24h

### Problem: DevPost OAuth fails
- GitHub account too new (< 24h old)
- **Solution:** Wait 48h and try again

### Problem: Account suspended immediately
- IP is banned or VPN detected
- **Solution:** Use residential proxy or mobile hotspot

---

## 📂 File Management

After each registration, update:
1. **account-pool.csv** (status, notes)
2. **Password manager** (optional, but recommended)

Example CSV flow:
```
pending → github_created → active
         → github_created → needs_review → banned
```

---

## ⏰ Recommended Timeline

| Day | Action | Time |
|-----|--------|------|
| 1 | Generate creds + GitHub signup | 15 min |
| 1 | Profile setup + initial activity | 10 min |
| 2-3 | DevPost signup + OAuth link | 15 min |
| 3-5 | Join test hackathon | 5 min |
| 7 | GitHub activity (star/commit) | 5 min |
| 14 | DevPost activity (comment) | 5 min |
| 21+ | Account ready for use | — |

**Total hands-on time:** ~1 hour per account (spread over 3 weeks)

---

## 🎯 Final Checklist (Per Account)

Before marking account as "active":
- [ ] GitHub email verified
- [ ] Profile pic uploaded
- [ ] Bio + location filled
- [ ] Starred 3+ repos
- [ ] Followed 3+ users
- [ ] Created 1 test repo
- [ ] Pushed 1+ commits
- [ ] DevPost registered
- [ ] DevPost linked to GitHub
- [ ] Joined 1 test hackathon
- [ ] No suspicious emails (verify/suspend)
- [ ] Login works without CAPTCHA

---

**You're done!** 🎉 Account is ready to use for hackathons.

Now repeat this 9 more times (slowly). Good luck! 🦞
