import { NextResponse } from "next/server";
import { updateUserStatus } from "@/lib/user-store";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ privyId: string }> }
) {
  const { privyId } = await params;
  const body = (await request.json()) as { status?: "active" | "disabled" };
  if (!body.status || !["active", "disabled"].includes(body.status)) {
    return NextResponse.json({ error: "invalid status" }, { status: 400 });
  }
  const user = await updateUserStatus(privyId, body.status);
  if (!user) {
    return NextResponse.json({ error: "user not found" }, { status: 404 });
  }
  return NextResponse.json({ user });
}
