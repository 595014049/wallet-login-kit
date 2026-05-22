"use client";

import { usePrivy } from "@privy-io/react-auth";

/** 登录失败时的常见网络提示 */
export function NetworkHint() {
  const { ready, authenticated } = usePrivy();
  if (!ready || authenticated) return null;

  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200/90">
      <p className="font-medium text-amber-100">若登录出现 Failed to fetch</p>
      <ul className="mt-2 list-inside list-disc space-y-1 text-amber-200/80">
        <li>确认能访问 Privy / WalletConnect（国内常需代理）</li>
        <li>
          社交登录需在 Privy Dashboard 开启后，再配置{" "}
          <code className="text-amber-100">NEXT_PUBLIC_PRIVY_LOGIN_METHODS</code>
        </li>
        <li>钱包弹窗点「拒绝」也会出现该提示，可重试并选择账户</li>
        <li>仅装一个钱包插件，避免 MetaMask 与 OKX 同时注入冲突</li>
      </ul>
    </div>
  );
}
