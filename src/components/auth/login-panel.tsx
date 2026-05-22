"use client";

import { usePrivy } from "@privy-io/react-auth";
import { Card } from "@/components/ui/card";
import { WalletLoginButton } from "@/components/auth/wallet-login-button";
import { useEnabledSocialProviders } from "@/hooks/use-enabled-social";
import { useMounted } from "@/hooks/use-mounted";

const walletProviders = [
  "MetaMask",
  "WalletConnect",
  "OKX Wallet",
  "Coinbase Wallet",
];

export function LoginPanel() {
  const { user, authenticated } = usePrivy();
  const mounted = useMounted();
  const socialProviders = useEnabledSocialProviders();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="钱包登录">
        <p className="mb-4 text-sm text-zinc-400">
          点击下方按钮打开 Privy 钱包弹窗（MetaMask / WalletConnect / OKX / Coinbase）。
        </p>
        <ul className="mb-6 grid grid-cols-2 gap-2">
          {walletProviders.map((w) => (
            <li
              key={w}
              className="rounded-lg border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-sm text-zinc-300"
            >
              {w}
            </li>
          ))}
        </ul>
        <WalletLoginButton fullWidth />
      </Card>

      <Card title="社交登录">
        {!mounted ? (
          <p className="text-sm text-zinc-500">加载中…</p>
        ) : socialProviders.length === 0 ? (
          <div className="space-y-3 text-sm text-zinc-400">
            <p>当前仅启用钱包登录。</p>
            <p>
              Dashboard 配置好 OAuth 后，在 <code className="text-indigo-400">.env.local</code> 添加：
            </p>
            <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 text-xs text-zinc-300">
              NEXT_PUBLIC_PRIVY_LOGIN_METHODS=wallet,google,twitter,telegram
            </pre>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-zinc-400">
              请用顶部 <strong className="text-white">Privy 登录</strong> 打开弹窗后选择 Google / X / Telegram。
            </p>
            <ul className="mb-6 space-y-2">
              {socialProviders.map((s) => (
                <li
                  key={s.key}
                  className="flex justify-between rounded-lg border border-zinc-700 px-3 py-2 text-sm"
                >
                  <span>{s.label}</span>
                  <span className="text-zinc-500">Privy OAuth</span>
                </li>
              ))}
            </ul>
            {authenticated && user && (
              <p className="rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                当前：{user.email?.address ?? user.id}
              </p>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
