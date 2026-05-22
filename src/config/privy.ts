import type { PrivyClientConfig } from "@privy-io/react-auth";
import { arbitrum, base, mainnet, sepolia } from "viem/chains";
import { enabledLoginMethods } from "./login-methods";

const wcId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim();

export const privyConfig: PrivyClientConfig = {
  ...(wcId ? { walletConnectCloudProjectId: wcId } : {}),
  defaultChain: mainnet,
  supportedChains: [mainnet, sepolia, base, arbitrum],
  loginMethods: enabledLoginMethods,
  appearance: {
    theme: "dark",
    accentColor: "#6366f1",
    walletChainType: "ethereum-only",
    walletList: ["wallet_connect_qr", "metamask", "okx_wallet", "coinbase_wallet", "detected_ethereum_wallets"] as any,
    showWalletLoginFirst: true,
  },
  // 演示可先关嵌入式钱包，减少 embedded-wallets 相关控制台噪音
  // 需要嵌入式钱包时删除下面整段 embeddedWallets 即可
  ...(process.env.NEXT_PUBLIC_PRIVY_EMBEDDED_WALLET === "true"
    ? {
        embeddedWallets: {
          ethereum: { createOnLogin: "users-without-wallets" },
        },
      }
    : {}),
};
