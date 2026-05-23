"use client";

import { usePrivy, useLinkAccount } from "@privy-io/react-auth";
import { Card } from "@/components/ui/card";
import { WalletLoginButton } from "@/components/auth/wallet-login-button";
import { useEnabledSocialProviders } from "@/hooks/use-enabled-social";

type SocialKey = "google" | "twitter" | "telegram";

const socialButtons: {
  key: SocialKey;
  label: string;
  icon: string;
  bg: string;
}[] = [
  { key: "google", label: "Google", icon: "G", bg: "bg-white hover:bg-zinc-200 text-zinc-800" },
  { key: "twitter", label: "X (Twitter)", icon: "𝕏", bg: "bg-zinc-100 hover:bg-zinc-300 text-zinc-900" },
  { key: "telegram", label: "Telegram", icon: "✈", bg: "bg-[#2AABEE] hover:bg-[#229ED9] text-white" },
];

export function LoginPanel() {
  const { user, authenticated, ready, login } = usePrivy();
  const { linkGoogle, linkTwitter, linkTelegram } = useLinkAccount();
  const socialProviders = useEnabledSocialProviders();

  const handleSocialLogin = (key: SocialKey) => {
    if (!ready) return;
    if (authenticated) {
      const linkMap: Record<SocialKey, () => void> = {
        google: linkGoogle,
        twitter: linkTwitter,
        telegram: linkTelegram,
      };
      linkMap[key]();
    } else {
      login({ loginMethods: [key] });
    }
  };

  const enabledSocials = socialButtons.filter((s) =>
    socialProviders.some((p) => p.key === s.key),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="钱包登录">
        <p className="mb-4 text-sm text-zinc-400">
          点击下方按钮连接钱包（MetaMask / OKX / Coinbase / WalletConnect）。
        </p>
        <WalletLoginButton fullWidth />
      </Card>

      <Card title="社交登录">
        {authenticated && user ? (
          <div className="space-y-4">
            <p className="rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
              已登录：
              {user.email?.address ??
                user.google?.email ??
                user.twitter?.username ??
                user.telegram?.username ??
                user.wallet?.address ??
                user.id}
            </p>
            <p className="text-sm text-zinc-400">绑定更多社交账号：</p>
            <div className="space-y-3">
              {enabledSocials.map(({ key, label, icon, bg }) => (
                <button
                  key={key}
                  type="button"
                  disabled={!ready}
                  onClick={() => handleSocialLogin(key)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${bg} ${
                    !ready ? "cursor-not-allowed opacity-60" : ""
                  }`}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 text-sm font-bold">
                    {icon}
                  </span>
                  <span>绑定 {label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : socialProviders.length === 0 ? (
          <div className="space-y-3 text-sm text-zinc-400">
            <p>当前未启用社交登录。</p>
            <p>
              在 Privy Dashboard 配置 OAuth 后在 <code className="text-indigo-400">.env.local</code> 添加：
            </p>
            <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 text-xs text-zinc-300">
              NEXT_PUBLIC_PRIVY_LOGIN_METHODS=wallet,google,twitter,telegram
            </pre>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-zinc-400">选择一个平台直接登录：</p>

            <div className="space-y-3">
              {enabledSocials.map(({ key, label, icon, bg }) => (
                <button
                  key={key}
                  type="button"
                  disabled={!ready}
                  onClick={() => handleSocialLogin(key)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${bg} ${
                    !ready ? "cursor-not-allowed opacity-60" : ""
                  }`}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 text-sm font-bold">
                    {icon}
                  </span>
                  <span>使用 {label} 登录</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}