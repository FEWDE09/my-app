# Celo Crowdfunding Platform - Deployment Guide

## Prerequisites

1. **Node.js** (v18 or higher)
2. **MetaMask** wallet with Celo Alfajores testnet configured
3. **CELO test tokens** for deployment and testing

## Getting CELO Test Tokens

1. Visit the [Celo Alfajores Faucet](https://faucet.celo.org/)
2. Connect your MetaMask wallet
3. Request test CELO tokens (you'll need some for gas fees)

## Contract Deployment

### 1. Set up Environment Variables

Copy the example environment file:
```bash
cp hardhat.env.example .env
```

Edit `.env` with your values:
```env
PRIVATE_KEY=your_private_key_here
CELOSCAN_API_KEY=your_celoscan_api_key_here
```

**⚠️ Important:** Never commit your private key to version control!

### 2. Compile the Contract

```bash
npm run compile
```

### 3. Deploy to Celo Alfajores Testnet

```bash
npm run deploy:alfajores
```

This will:
- Deploy the contract to Celo Alfajores testnet
- Output the contract address
- Optionally verify the contract on CeloScan

### 4. Update Contract Address

After deployment, update the contract address in:
- `lib/contract.ts` - Update `CROWDFUNDING_CONTRACT_ADDRESS`
- `app/campaigns/[id]/page.tsx` - Update the mock contract address
- `app/create/page.tsx` - Update the mock contract address

## Frontend Configuration

### 1. Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_CROWDFUNDING_CONTRACT_ADDRESS=your_deployed_contract_address
```

### 2. WalletConnect Project ID

1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project
3. Copy the Project ID to your environment variables

### 3. Run the Frontend

```bash
npm run dev
```

## Testing the Platform

### 1. Connect Wallet

1. Open http://localhost:3000
2. Click "Connect Wallet" in the top right
3. Select MetaMask
4. Ensure you're on Celo Alfajores testnet

### 2. Create a Campaign

1. Click "Create Campaign" in the navigation
2. Fill in campaign details:
   - Title: "Test Campaign"
   - Description: "This is a test campaign"
   - Goal: 1 CELO
   - Deadline: Set to future date
   - Image URL: Any valid image URL
3. Click "Create Campaign"
4. Confirm the transaction in MetaMask

### 3. Contribute to Campaign

1. Browse to the campaigns page
2. Click on your created campaign
3. Enter contribution amount (e.g., 0.1 CELO)
4. Click "Contribute"
5. Confirm the transaction in MetaMask

### 4. Verify on CeloScan

1. Visit [CeloScan Alfajores](https://alfajores.celoscan.io/)
2. Search for your contract address
3. View transactions and contract interactions

## Network Configuration

### Celo Alfajores Testnet
- **Chain ID:** 44787
- **RPC URL:** https://alfajores-forno.celo-testnet.org
- **Block Explorer:** https://alfajores.celoscan.io
- **Currency:** CELO

### Adding Celo Alfajores to MetaMask

1. Open MetaMask
2. Click "Add Network"
3. Enter the following details:
   - Network Name: Celo Alfajores
   - RPC URL: https://alfajores-forno.celo-testnet.org
   - Chain ID: 44787
   - Currency Symbol: CELO
   - Block Explorer: https://alfajores.celoscan.io

## Troubleshooting

### Common Issues

1. **"Insufficient funds" error:**
   - Ensure you have CELO tokens in your wallet
   - Get test tokens from the faucet

2. **"Contract not found" error:**
   - Verify the contract address is correct
   - Ensure you're on the right network

3. **Transaction fails:**
   - Check gas fees
   - Ensure sufficient CELO balance
   - Try increasing gas limit

### Getting Help

- [Celo Documentation](https://docs.celo.org/)
- [Celo Discord](https://discord.gg/celo)
- [Celo Forum](https://forum.celo.org/)

## Production Deployment

### 1. Deploy to Celo Mainnet

```bash
npm run deploy:celo
```

### 2. Update Frontend

- Change network configuration to Celo mainnet
- Update contract address
- Deploy frontend to Vercel/Netlify

### 3. Security Considerations

- Audit smart contract code
- Test thoroughly on testnet
- Use multi-signature wallets for contract ownership
- Implement proper access controls

## Smart Contract Features

The deployed contract includes:

- ✅ Campaign creation
- ✅ Contribution handling
- ✅ Fund withdrawal (when goal reached)
- ✅ Campaign deletion with refunds
- ✅ Reentrancy protection
- ✅ Event logging for transparency

## Next Steps

1. **Add more features:**
   - Campaign updates
   - Milestone-based funding
   - Multi-token support
   - Governance features

2. **Improve UI/UX:**
   - Mobile optimization
   - Better error handling
   - Loading states
   - Transaction history

3. **Analytics:**
   - Campaign performance metrics
   - User engagement tracking
   - Success rate analysis
