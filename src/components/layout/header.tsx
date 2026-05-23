"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";

const nav = [
  { href: "/", label: "登录" },
  { href: "/profile", label: "Profile" },
  { href: "/wallets", label: "钱包绑定" },
  { href: "/session", label: "Session" },
  { href: "/admin", label: "后台" },
];

export function Header() {
  const pathname = usePathname();
  const { ready, authenticated, logout, user, login } = usePrivy();

  const handleLogin = () => {
    if (!ready) return;
    login();
  };

  const socialDisplayName: string | undefined = (() => {
    if (!user) return undefined;
    const social = user.linkedAccounts.find((a) =>
      ["google_oauth", "twitter_oauth", "telegram"].includes(a.type),
    );
    if (!social) return undefined;
    if (social.type === "google_oauth" && "email" in social) return social.email as string;
    if (
      (social.type === "twitter_oauth" || social.type === "telegram") &&
      "username" in social
    )
      return `@${social.username}`;
    return undefined;
  })();

  const walletAddress: string | undefined = (() => {
    if (!user) return undefined;
    const linkedWallet = user.linkedAccounts.find((a) => a.type === "wallet");
    if (linkedWallet && linkedWallet.type === "wallet") {
      return linkedWallet.address;
    }
    return undefined;
  })();

  const shortAddr = walletAddress
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : undefined;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-semibold text-white">
            Wallet Login Kit
          </Link>
          <nav className="hidden items-center gap-1 sm:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  pathname === item.href
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {authenticated ? (
            <>
              {socialDisplayName && (
                <span className="rounded-lg bg-zinc-800/80 px-3 py-1.5 text-xs text-sky-400">
                  {socialDisplayName}
                </span>
              )}
              {!socialDisplayName && shortAddr && (
                <span className="rounded-lg bg-zinc-800/80 px-3 py-1.5 font-mono text-xs text-emerald-400">
                  {shortAddr}
                </span>
              )}
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-zinc-300 hover:text-white"
              >
                退出
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogin}
              disabled={!ready}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {ready ? "Privy 登录" : "加载中…"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
