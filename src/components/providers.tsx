"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "@privy-io/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { privyConfig } from "@/config/privy";
import { wagmiConfig } from "@/config/wagmi";
import { isValidPrivyAppId } from "@/lib/privy-app-id";

function ConfigError({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-8 text-center text-zinc-300">
      <div className="max-w-lg space-y-4 text-left">
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        <div className="space-y-2 text-sm text-zinc-400">{children}</div>
      </div>
    </div>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID?.trim();
  const wcId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim();

  useEffect(() => {
    console.log("[Providers] wcId:", wcId);
    console.log("[Providers] privyConfig has walletConnectCloudProjectId:", !!privyConfig.walletConnectCloudProjectId);
  }, []);

  if (!appId) {
    return (
      <ConfigError title="请配置 Privy App ID">
        <p>
          复制 <code className="text-indigo-400">.env.local.example</code> 为{" "}
          <code className="text-indigo-400">.env.local</code>
        </p>
        <p>
          设置 <code className="text-indigo-400">NEXT_PUBLIC_PRIVY_APP_ID</code>
        </p>
      </ConfigError>
    );
  }

  if (!isValidPrivyAppId(appId)) {
    return (
      <ConfigError title="Privy App ID 格式不正确">
        <p>
          当前值：<code className="text-amber-400">{appId}</code>
        </p>
        <p>
          请到 Privy Dashboard → Settings → 复制 App ID（<code>cmp...</code> 或{" "}
          <code>cl...</code> 开头）。
        </p>
      </ConfigError>
    );
  }

  return (
    <PrivyProvider appId={appId} config={privyConfig}>
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={wagmiConfig}>{children}</WagmiProvider>
      </QueryClientProvider>
    </PrivyProvider>
  );
}
