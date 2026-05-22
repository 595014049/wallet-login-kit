"use client";

import { usePrivy } from "@privy-io/react-auth";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { useSyncUser } from "@/hooks/use-sync-user";

export default function ProfilePage() {
  const { ready, authenticated, user, login } = usePrivy();
  useSyncUser();

  if (!ready) return <p className="text-zinc-400">加载中…</p>;
  if (!authenticated || !user) {
    return (
      <Card title="Profile">
        <p className="mb-4 text-zinc-400">请先登录。</p>
        <button type="button" onClick={login} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white">
          去登录
        </button>
      </Card>
    );
  }

  const wallets = user.linkedAccounts.filter((a) => a.type === "wallet");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Profile</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="基本信息">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <dt className="text-zinc-500">Privy ID</dt>
              <dd className="truncate font-mono text-xs">{user.id}</dd>
            </div>
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <dt className="text-zinc-500">邮箱</dt>
              <dd>{user.email?.address ?? "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <dt className="text-zinc-500">Google</dt>
              <dd>{user.google?.email ?? "—"}</dd>
            </div>
            <div className="flex justify-between border-b border-zinc-800 pb-2">
              <dt className="text-zinc-500">Telegram</dt>
              <dd>{user.telegram?.username ?? "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">X</dt>
              <dd>{user.twitter?.username ?? "—"}</dd>
            </div>
          </dl>
        </Card>
        <Card title="已关联账号">
          <ul className="space-y-2">
            {user.linkedAccounts.map((a, i) => (
              <li key={`${a.type}-${i}`} className="rounded-lg border border-zinc-700 px-3 py-2 text-sm">
                <span className="text-indigo-400">{a.type}</span>
                {"address" in a && a.address && (
                  <span className="ml-2 font-mono text-xs text-zinc-400">{a.address}</span>
                )}
              </li>
            ))}
          </ul>
          <Link href="/wallets" className="mt-4 inline-block text-sm text-indigo-400">
            管理钱包绑定 →
          </Link>
        </Card>
      </div>
      <Card title="钱包地址">
        {wallets.length === 0 ? (
          <p className="text-sm text-zinc-500">暂无</p>
        ) : (
          <ul className="space-y-2 font-mono text-sm">
            {wallets.map((w) =>
              w.type === "wallet" ? <li key={w.address}>{w.address}</li> : null
            )}
          </ul>
        )}
      </Card>
    </div>
  );
}
