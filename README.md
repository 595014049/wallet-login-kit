# Demo 1 · Wallet Login Kit

最快成交的钱包 + 社交登录演示：**Next.js · Privy · Wagmi · RainbowKit**。

## 功能

| 模块 | 路由 | 说明 |
|------|------|------|
| 钱包登录 | `/` | MetaMask、WalletConnect、OKX、Coinbase |
| 社交登录 | `/` | Google、Telegram、X |
| Profile | `/profile` | 用户资料与关联账号 |
| 钱包绑定 | `/wallets` | 多钱包 + Wagmi 活跃地址 |
| Session | `/session` | 会话与 Access Token |
| 后台 | `/admin` | 用户列表、启用/禁用 |

## 快速开始

```bash
cd demo-1-wallet-login-kit
cp .env.local.example .env.local
# 编辑 .env.local，填入 NEXT_PUBLIC_PRIVY_APP_ID
npm install --legacy-peer-deps
npm run dev
```

打开 http://localhost:3000

## Privy Dashboard

1. 创建应用 → 复制 **App ID**
2. 启用 Login methods：`Wallet`、`Google`、`Twitter`、`Telegram`
3. Wallet list：MetaMask → WalletConnect → OKX → Coinbase
4. （可选）WalletConnect Project ID → `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

## 技术栈说明

- **Privy**：统一身份（钱包 + OAuth）、Session
- **@privy-io/wagmi**：Privy 钱包 ↔ Wagmi 同步
- **RainbowKit**：顶部 ConnectButton
- **wagmi@2.19.5**：与 RainbowKit 兼容（勿用 wagmi v3）

## 中文路径注意

项目路径含中文时，请使用 `npm run dev` / `npm run build`（已加 `--webpack`），避免 Turbopack panic。

## 生产建议

用 Privy Server SDK 校验 Token，数据库存用户，替换 `data/users.json` 演示存储。
