/** Privy App ID：Dashboard → Settings → App ID（常见为 cl... 或 cmp...） */
export function isValidPrivyAppId(appId: string | undefined): boolean {
  if (!appId || appId === "your-privy-app-id") return false;
  const id = appId.trim();
  // 拒绝纯数字、过短占位符
  if (/^\d+$/.test(id) || id.length < 20) return false;
  return /^(cl|cmp)[a-z0-9]+$/i.test(id);
}
