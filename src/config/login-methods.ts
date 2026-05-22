import type { PrivyClientConfig } from "@privy-io/react-auth";

export type PrivyLoginMethod = NonNullable<
  PrivyClientConfig["loginMethods"]
>[number];

const ALL_SOCIAL: { key: PrivyLoginMethod; label: string }[] = [
  { key: "google", label: "Google" },
  { key: "twitter", label: "X (Twitter)" },
  { key: "telegram", label: "Telegram" },
];

/** 从环境变量解析；默认仅 wallet，避免 Dashboard 未配置时报错 */
export function getEnabledLoginMethods(): PrivyLoginMethod[] {
  const raw = process.env.NEXT_PUBLIC_PRIVY_LOGIN_METHODS?.trim();
  if (!raw) return ["wallet"];

  const allowed = new Set<PrivyLoginMethod>([
    "wallet",
    "google",
    "twitter",
    "telegram",
    "email",
    "sms",
  ]);

  const parsed = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s): s is PrivyLoginMethod => allowed.has(s as PrivyLoginMethod));

  return parsed.length > 0 ? parsed : ["wallet"];
}

export const enabledLoginMethods = getEnabledLoginMethods();

export const enabledSocialProviders = ALL_SOCIAL.filter((s) =>
  enabledLoginMethods.includes(s.key)
);
