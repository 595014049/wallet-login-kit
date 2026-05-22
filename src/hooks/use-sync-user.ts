"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useEffect, useRef } from "react";

function mapLinkedAccounts(user: ReturnType<typeof usePrivy>["user"]) {
  if (!user) return [];
  return user.linkedAccounts.map((account) => {
    const base = { type: account.type };
    if (account.type === "wallet") return { ...base, address: account.address };
    if (account.type === "email") return { ...base, email: account.address };
    if (account.type === "google_oauth")
      return { ...base, email: account.email, subject: account.subject };
    if (account.type === "twitter_oauth")
      return { ...base, username: account.username ?? undefined, subject: account.subject };
    if (account.type === "telegram")
      return { ...base, username: account.username ?? undefined, subject: account.telegramUserId };
    return base;
  });
}

export function useSyncUser() {
  const { ready, authenticated, user, getAccessToken } = usePrivy();
  const syncedRef = useRef<string | null>(null);
  const syncingRef = useRef(false);

  useEffect(() => {
    if (!ready || !authenticated || !user || syncedRef.current === user.id || syncingRef.current) {
      return;
    }

    const wallets = user.linkedAccounts
      .filter((a) => a.type === "wallet")
      .map((a) => (a.type === "wallet" ? a.address : ""))
      .filter(Boolean);

    const emailAccount = user.linkedAccounts.find((a) => a.type === "email");
    const googleAccount = user.linkedAccounts.find((a) => a.type === "google_oauth");

    syncingRef.current = true;

    void (async () => {
      try {
        const token = await getAccessToken();
        const res = await fetch("/api/sync", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            privyId: user.id,
            email:
              user.email?.address ??
              (emailAccount?.type === "email" ? emailAccount.address : undefined) ??
              (googleAccount?.type === "google_oauth" ? googleAccount.email : undefined),
            displayName:
              user.twitter?.username ?? user.google?.name ?? user.telegram?.username,
            avatarUrl: user.twitter?.profilePictureUrl ?? undefined,
            wallets,
            linkedAccounts: mapLinkedAccounts(user),
          }),
        });
        if (res.ok) syncedRef.current = user.id;
      } catch {
        // 本地同步失败不影响 Privy 登录，避免控制台刷 Failed to fetch
      } finally {
        syncingRef.current = false;
      }
    })();
  }, [ready, authenticated, user, getAccessToken]);
}
