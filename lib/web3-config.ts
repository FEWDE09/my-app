import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { celo, celoAlfajores } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'CrowdFund Celo',
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || 'your-project-id',
  chains: [celoAlfajores, celo], // Celo testnet and mainnet
  ssr: true,
});
