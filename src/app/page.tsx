"use client";

import { LoginPanel } from "@/components/auth/login-panel";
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
      <LoginPanel />
    </div>
  );
}
