import { NextResponse } from "next/server";
import { upsertUser } from "@/lib/user-store";
import type { LinkedAccountSnapshot } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      privyId: string;
      email?: string;
      displayName?: string;
      avatarUrl?: string;
      wallets: string[];
      linkedAccounts: LinkedAccountSnapshot[];
    };
    if (!body.privyId) {
      return NextResponse.json({ error: "privyId required" }, { status: 400 });
    }
    const user = await upsertUser({
      id: body.privyId,
      privyId: body.privyId,
      email: body.email,
      displayName: body.displayName,
      avatarUrl: body.avatarUrl,
      wallets: body.wallets ?? [],
      linkedAccounts: body.linkedAccounts ?? [],
      lastLoginAt: new Date().toISOString(),
    });
    return NextResponse.json({ user });
  } catch (e) {
    console.error("[sync]", e);
    return NextResponse.json({ error: "sync failed" }, { status: 500 });
  }
}
