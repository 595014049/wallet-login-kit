"use client";

import { useEffect, useState } from "react";

/** 避免 NEXT_PUBLIC_* 在 SSR/CSR 不一致导致 Hydration 报错 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
