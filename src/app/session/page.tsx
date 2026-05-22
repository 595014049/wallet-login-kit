"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

export default function SessionPage() {
  const { ready, authenticated, user, logout, getAccessToken } = usePrivy();
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshToken = useCallback(async () => {
    setLoading(true);
    try {
      setToken(await getAccessToken());
    } finally {
      setLoading(false);
    }
  }, [getAccessToken]);

  useEffect(() => {
    if (authenticated) void refreshToken();
    else setToken(null);
  }, [authenticated, refreshToken]);

  if (!ready) return <p className="text-zinc-400">加载中…</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Session</h1>
      <Card title="会话状态">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-500">已登录</dt>
            <dd className={authenticated ? "text-emerald-400" : ""}>{authenticated ? "是" : "否"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-zinc-500">用户 ID</dt>
            <dd className="font-mono text-xs">{user?.id ?? "—"}</dd>
          </div>
        </dl>
      </Card>
      <Card title="Access Token">
        <div className="mb-4 flex gap-2">
          <button
            type="button"
            disabled={!authenticated || loading}
            onClick={() => void refreshToken()}
            className="rounded-lg border border-zinc-600 px-3 py-1.5 text-sm disabled:opacity-50"
          >
            刷新
          </button>
          <button
            type="button"
            disabled={!authenticated}
            onClick={logout}
            className="rounded-lg bg-red-600/80 px-3 py-1.5 text-sm text-white"
          >
            结束会话
          </button>
        </div>
        {token ? (
          <pre className="max-h-48 overflow-auto rounded-lg bg-zinc-950 p-4 text-xs break-all text-zinc-400">
            {token}
          </pre>
        ) : (
          <p className="text-sm text-zinc-500">{authenticated ? "暂无" : "登录后可见"}</p>
        )}
      </Card>
    </div>
  );
}
