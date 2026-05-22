import { createConfig } from "@privy-io/wagmi";
import { http } from "viem";
import { mainnet, sepolia, base, arbitrum } from "viem/chains";

export const wagmiConfig = createConfig({
  chains: [mainnet, sepolia, base, arbitrum],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
    [base.id]: http(),
    [arbitrum.id]: http(),
  },
});

export const supportedChains = [mainnet, sepolia, base, arbitrum] as const;
