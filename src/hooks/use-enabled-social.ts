"use client";

import { useMemo } from "react";
import { getEnabledLoginMethods } from "@/config/login-methods";

const ALL_SOCIAL = [
  { key: "google" as const, label: "Google" },
  { key: "twitter" as const, label: "X (Twitter)" },
  { key: "telegram" as const, label: "Telegram" },
];

export function useEnabledSocialProviders() {
  return useMemo(() => {
    const methods = getEnabledLoginMethods();
    return ALL_SOCIAL.filter((s) => methods.includes(s.key));
  }, []);
}
