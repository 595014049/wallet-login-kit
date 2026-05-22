"use client";

import { useLinkAccount, usePrivy, useWallets } from "@privy-io/react-auth";
import { useSetActiveWallet } from "@privy-io/wagmi";
import { useAccount } from "wagmi";
import { Card } from "@/components/ui/card";
import { useSyncUser } from "@/hooks/use-sync-user";

export default function WalletsPage() {
  const { ready, authenticated, login } = usePrivy();
  const { wallets } = useWallets();
  const { linkWallet } = useLinkAccount();
  const { setActiveWallet } = useSetActiveWallet();
  const { address, chainId } = useAccount();
  useSyncUser();

  if (!ready) return <p className="text-zinc-400">加载中…</p>;
  if (!authenticated) {
    return (
      <Card title="钱包绑定">
        <button type="button" onClick={login} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">
          登录
        </button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">钱包绑定</h1>
        <button type="button" onClick={linkWallet} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">
          绑定新钱包
        </button>
      </div>
      <Card title="Wagmi 活跃地址">
        <p className="font-mono text-sm">address: {address ?? "未连接"}</p>
        <p className="font-mono text-sm">chainId: {chainId ?? "—"}</p>
      </Card>
      <Card title="已绑定钱包">
        {wallets.length === 0 ? (
          <p className="text-sm text-zinc-500">暂无钱包</p>
        ) : (
          <ul className="space-y-3">
            {wallets.map((w) => (
              <li key={w.address} className="flex justify-between gap-3 rounded-xl border border-zinc-700 p-4">
                <div>
                  <p className="font-mono text-sm">{w.address}</p>
                  <p className="text-xs text-zinc-500">{w.walletClientType}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void setActiveWallet(w)}
                  className="rounded-lg border border-zinc-600 px-3 py-1.5 text-xs hover:border-indigo-500"
                >
                  设为 Wagmi 活跃
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
