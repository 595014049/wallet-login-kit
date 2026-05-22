import { NextResponse } from "next/server";
import { listUsers } from "@/lib/user-store";

export async function GET() {
  const users = await listUsers();
  return NextResponse.json({ users, total: users.length });
}
