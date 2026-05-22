"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useEffect, useState } from "react";

export function PrivyStatus() {
  const { ready, authenticated } = usePrivy();
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (ready) {
      setSlow(false);
      return;
    }
    const t = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(t);
  }, [ready]);

  if (ready || authenticated) return null;

  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm ${
        slow
          ? "border-red-500/40 bg-red-500/10 text-red-200"
          : "border-zinc-700 bg-zinc-900/50 text-zinc-400"
      }`}
    >
      {slow ? (
        <>
          <p className="font-medium text-red-100">Privy 未能完成初始化（按钮会不可用）</p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-red-200/80">
            <li>终端若出现 <code>Error generating app config: Failed to fetch</code>，需能访问 Privy（国内常需代理）</li>
            <li>确认 App ID 正确，且 Dashboard 已添加 <code>http://localhost:3000</code></li>
            <li>社交登录未在 Dashboard 配置时，请设 <code>NEXT_PUBLIC_PRIVY_LOGIN_METHODS=wallet</code></li>
          </ul>
        </>
      ) : (
        <p>Privy 正在加载，请稍候…</p>
      )}
    </div>
  );
}
