export type LinkedAccountSnapshot = {
  type: string;
  address?: string;
  email?: string;
  username?: string;
  subject?: string;
};

export type StoredUser = {
  id: string;
  privyId: string;
  email?: string;
  displayName?: string;
  avatarUrl?: string;
  wallets: string[];
  linkedAccounts: LinkedAccountSnapshot[];
  lastLoginAt: string;
  createdAt: string;
  status: "active" | "disabled";
};
