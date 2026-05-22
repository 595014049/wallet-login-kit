"use client";

import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import type { StoredUser } from "@/lib/types";

export default function AdminPage() {
  const [users, setUsers] = useState<StoredUser[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/users");
      const data = (await res.json()) as { users: StoredUser[] };
      setUsers(data.users ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const toggle = async (privyId: string, status: "active" | "disabled") => {
    await fetch(`/api/users/${encodeURIComponent(privyId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">用户管理</h1>
          <p className="text-sm text-zinc-400">登录后自动同步至本地 JSON</p>
        </div>
        <button type="button" onClick={() => void load()} className="rounded-lg border border-zinc-600 px-3 py-1.5 text-sm">
          刷新
        </button>
      </div>
      <Card title={`用户列表 (${users.length})`}>
        {loading ? (
          <p className="text-sm text-zinc-500">加载中…</p>
        ) : users.length === 0 ? (
          <p className="text-sm text-zinc-500">暂无用户，请先在首页登录。</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-700 text-zinc-500">
                <th className="pb-2">用户</th>
                <th className="pb-2">钱包</th>
                <th className="pb-2">最近登录</th>
                <th className="pb-2">状态</th>
                <th className="pb-2">操作</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.privyId} className="border-b border-zinc-800">
                  <td className="py-3">
                    <p>{u.displayName ?? u.email ?? u.privyId.slice(0, 12)}</p>
                    <p className="font-mono text-xs text-zinc-500">{u.privyId}</p>
                  </td>
                  <td className="py-3">{u.wallets.length}</td>
                  <td className="py-3">{new Date(u.lastLoginAt).toLocaleString("zh-CN")}</td>
                  <td className="py-3">{u.status === "active" ? "正常" : "禁用"}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() =>
                        void toggle(u.privyId, u.status === "active" ? "disabled" : "active")
                      }
                      className="text-xs text-indigo-400 hover:underline"
                    >
                      {u.status === "active" ? "禁用" : "启用"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
