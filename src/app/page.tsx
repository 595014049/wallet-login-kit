"use client";

import { PrivyStatus } from "@/components/auth/privy-status";
import { useSyncUser } from "@/hooks/use-sync-user";

export default function HomePage() {
  useSyncUser();

  return (
    <div className="space-y-8">
      <PrivyStatus />
    </div>
  );
}
