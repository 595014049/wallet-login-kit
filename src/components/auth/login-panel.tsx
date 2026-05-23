"use client";

import { usePrivy, useLinkAccount, useUnlinkOAuth, useUnlinkTelegram } from "@privy-io/react-auth";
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
  const { authenticated, ready, login, user } = usePrivy();
  const { linkGoogle, linkTwitter, linkTelegram } = useLinkAccount();
  const { unlink: unlinkOAuth } = useUnlinkOAuth();
  const { unlink: unlinkTelegram } = useUnlinkTelegram();
  const socialProviders = useEnabledSocialProviders();

  type LinkedSocialInfo = { key: SocialKey; label: string; detail: string };
  const linkedSocial: LinkedSocialInfo | null = (() => {
    if (!user) return null;
    if (user.google) return { key: "google", label: "Google", detail: user.google.email ?? "未知邮箱" };
    if (user.twitter) return { key: "twitter", label: "X (Twitter)", detail: user.twitter.username ?? "未知用户名" };
    if (user.telegram) return { key: "telegram", label: "Telegram", detail: user.telegram.username ?? user.telegram.firstName ?? "未知用户名" };
    return null;
  })();

  const handleSocialLogin = (key: SocialKey) => {
    if (!ready) return;
    login({ loginMethods: [key] });
  };

  const handleBindSocial = async (key: SocialKey) => {
    if (!ready || !user) return;

    if (user.google) {
      await unlinkOAuth({ provider: "google", subject: user.google.subject });
    } else if (user.twitter) {
      await unlinkOAuth({ provider: "twitter", subject: user.twitter.subject });
    } else if (user.telegram) {
      await unlinkTelegram({ telegramUserId: user.telegram.telegramUserId });
    }

    const linkMap: Record<SocialKey, () => void> = {
      google: linkGoogle,
      twitter: linkTwitter,
      telegram: linkTelegram,
    };
    linkMap[key]();
  };

  const enabledSocials = socialButtons.filter((s) =>
    socialProviders.some((p) => p.key === s.key),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="钱包登录">
        <WalletLoginButton fullWidth />
      </Card>

      <Card title="社交登录">
        {socialProviders.length === 0 ? (
          <div className="space-y-3 text-sm text-zinc-400">
            <p>当前未启用社交登录。</p>
            <p>
              在 Privy Dashboard 配置 OAuth 后在 <code className="text-indigo-400">.env.local</code> 添加：
            </p>
            <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 text-xs text-zinc-300">
              NEXT_PUBLIC_PRIVY_LOGIN_METHODS=wallet,google,twitter,telegram
            </pre>
          </div>
        ) : !authenticated ? (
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
        ) : linkedSocial ? (
          <div className="space-y-4">
            <p className="text-sm text-zinc-400">当前已绑定社交账号：</p>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
              <p className="text-sm font-medium text-emerald-400">
                已绑定 {linkedSocial.label}
              </p>
              <p className="mt-1 text-xs text-emerald-300/70">
                {linkedSocial.detail}
              </p>
            </div>
            <p className="text-sm text-zinc-400">更换绑定的社交账号：</p>
            <div className="space-y-3">
              {enabledSocials
                .filter((s) => s.key !== linkedSocial.key)
                .map(({ key, label, icon, bg }) => (
                  <button
                    key={key}
                    type="button"
                    disabled={!ready}
                    onClick={() => handleBindSocial(key)}
                    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${bg} ${
                      !ready ? "cursor-not-allowed opacity-60" : ""
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/20 text-sm font-bold">
                      {icon}
                    </span>
                    <span>更换为 {label}</span>
                  </button>
                ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-zinc-400">绑定一个社交账号：</p>
            <div className="space-y-3">
              {enabledSocials.map(({ key, label, icon, bg }) => (
                <button
                  key={key}
                  type="button"
                  disabled={!ready}
                  onClick={() => handleBindSocial(key)}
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
        )}
      </Card>
    </div>
  );
}