"use client";

import { LoginPanel } from "@/components/auth/login-panel";
import { NetworkHint } from "@/components/auth/network-hint";
import { ConsoleHint } from "@/components/auth/console-hint";
import { PrivyStatus } from "@/components/auth/privy-status";
import { useSyncUser } from "@/hooks/use-sync-user";

export default function HomePage() {
  useSyncUser();

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-2 text-sm font-medium text-indigo-400">Demo 1</p>
        <h1 className="text-3xl font-bold text-white">Wallet Login Kit</h1>
        <p className="mt-2 max-w-2xl text-zinc-400">
          钱包（MetaMask / WalletConnect / OKX / Coinbase）+ 社交（Google /
          Telegram / X）+ Profile / 钱包绑定 / Session + 后台用户管理。
        </p>
      </div>
      <PrivyStatus />
      <NetworkHint />
      <ConsoleHint />
      <LoginPanel />
      <div className="grid gap-4 text-sm text-zinc-500 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 p-4">
          <strong className="text-zinc-300">Privy</strong>
          <p className="mt-1">统一登录与账号关联</p>
        </div>
        <div className="rounded-xl border border-zinc-800 p-4">
          <strong className="text-zinc-300">Wagmi</strong>
          <p className="mt-1">链上状态与交易</p>
        </div>
        <div className="rounded-xl border border-zinc-800 p-4">
          <strong className="text-zinc-300">RainbowKit</strong>
          <p className="mt-1">钱包 UI 组件</p>
        </div>
      </div>
    </div>
  );
}
