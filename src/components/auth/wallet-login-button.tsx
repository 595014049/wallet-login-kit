"use client";

import { usePrivy } from "@privy-io/react-auth";

type Props = {
  className?: string;
  fullWidth?: boolean;
};

export function WalletLoginButton({ className = "", fullWidth }: Props) {
  const { ready, authenticated, login, connectWallet } = usePrivy();

  const handleClick = () => {
    if (!ready) return;
    if (authenticated) {
      login();
    } else {
      connectWallet();
    }
  };

  const label = !ready
    ? "Privy 加载中…"
    : authenticated
      ? "已登录 · 打开账号菜单"
      : "连接钱包 / 登录";

  return (
    <div className={fullWidth ? "w-full" : ""}>
      <button
        type="button"
        onClick={handleClick}
        disabled={!ready}
        className={`rounded-xl bg-indigo-600 py-3 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 ${fullWidth ? "w-full" : ""} ${className}`}
      >
        {label}
      </button>
      {!ready && (
        <p className="mt-2 text-center text-xs text-zinc-500">
          加载完成后按钮可点击；若一直灰色请查看上方红色提示
        </p>
      )}
    </div>
  );
}
