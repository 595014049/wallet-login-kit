import { promises as fs } from "fs";
import path from "path";
import type { StoredUser } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

async function ensureStore(): Promise<StoredUser[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(USERS_FILE, "utf-8");
    return JSON.parse(raw) as StoredUser[];
  } catch {
    await fs.writeFile(USERS_FILE, "[]", "utf-8");
    return [];
  }
}

async function writeStore(users: StoredUser[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

export async function listUsers(): Promise<StoredUser[]> {
  const users = await ensureStore();
  return users.sort(
    (a, b) =>
      new Date(b.lastLoginAt).getTime() - new Date(a.lastLoginAt).getTime()
  );
}

export async function upsertUser(
  input: Omit<StoredUser, "createdAt" | "status"> & {
    createdAt?: string;
    status?: StoredUser["status"];
  }
): Promise<StoredUser> {
  const users = await ensureStore();
  const index = users.findIndex((u) => u.privyId === input.privyId);
  const now = new Date().toISOString();

  if (index >= 0) {
    const existing = users[index];
    const updated: StoredUser = {
      ...existing,
      ...input,
      createdAt: existing.createdAt,
      status: input.status ?? existing.status,
      lastLoginAt: input.lastLoginAt ?? now,
    };
    users[index] = updated;
    await writeStore(users);
    return updated;
  }

  const created: StoredUser = {
    ...input,
    createdAt: input.createdAt ?? now,
    status: input.status ?? "active",
    lastLoginAt: input.lastLoginAt ?? now,
  };
  users.push(created);
  await writeStore(users);
  return created;
}

export async function updateUserStatus(
  privyId: string,
  status: StoredUser["status"]
): Promise<StoredUser | null> {
  const users = await ensureStore();
  const index = users.findIndex((u) => u.privyId === privyId);
  if (index < 0) return null;
  users[index] = { ...users[index], status };
  await writeStore(users);
  return users[index];
}
