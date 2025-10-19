# CrowdFund - Web3 Crowdfunding Platform

A decentralized crowdfunding platform built with Next.js, TypeScript, and Web3 technologies. This platform allows creators to launch campaigns and supporters to contribute using blockchain technology.

## Features

- 🚀 **Campaign Creation**: Create and launch crowdfunding campaigns
- 💰 **Secure Contributions**: Contribute to campaigns using Web3 wallets
- 🔍 **Campaign Discovery**: Browse and search campaigns with filtering
- 👤 **User Profiles**: Track your campaigns and contributions
- 🔗 **Web3 Integration**: Built with wagmi, RainbowKit, and Viem
- 📱 **Responsive Design**: Modern UI with Tailwind CSS
- ⚡ **Real-time Updates**: Live campaign statistics and progress

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Web3**: wagmi, Viem, RainbowKit
- **State Management**: TanStack Query
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A Web3 wallet (MetaMask, WalletConnect, etc.)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_INFURA_PROJECT_ID=your_infura_project_id_here
NEXT_PUBLIC_CROWDFUNDING_CONTRACT_ADDRESS=your_contract_address
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Smart Contract

This application is designed to work with a crowdfunding smart contract. The contract should include:

- Campaign creation functionality
- Contribution handling
- Fund withdrawal for successful campaigns
- Refund mechanism for failed campaigns

### Contract Functions

- `createCampaign()` - Create a new crowdfunding campaign
- `contribute()` - Contribute to a campaign
- `withdrawFunds()` - Withdraw funds (campaign creator only)
- `refund()` - Refund contributions (if campaign fails)
- `getCampaign()` - Get campaign details
- `getCampaignCount()` - Get total number of campaigns

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── campaigns/         # Campaign pages
│   ├── create/           # Campaign creation
│   ├── profile/          # User profile
│   └── page.tsx          # Homepage
├── components/           # React components
│   ├── Web3Provider.tsx  # Web3 context provider
│   ├── Navbar.tsx       # Navigation component
│   ├── Footer.tsx       # Footer component
│   └── homepage.tsx     # Homepage components
├── hooks/               # Custom React hooks
│   └── useContract.ts   # Smart contract hooks
├── lib/                 # Utility libraries
│   ├── contract.ts      # Contract ABI and config
│   ├── utils.ts         # Helper functions
│   └── web3-config.ts   # Web3 configuration
└── types/               # TypeScript type definitions
    └── campaign.ts       # Campaign types
```

## Usage

### Creating a Campaign

1. Connect your Web3 wallet
2. Navigate to the "Create" page
3. Fill in campaign details:
   - Title and description
   - Funding goal (in ETH)
   - Campaign deadline
   - Category
   - Campaign image
4. Submit the campaign

### Contributing to Campaigns

1. Browse campaigns on the homepage or campaigns page
2. Click on a campaign to view details
3. Enter contribution amount
4. Confirm the transaction in your wallet

### Managing Your Profile

1. Connect your wallet
2. Navigate to "Profile" to view:
   - Your created campaigns
   - Your contributions
   - Campaign statistics

## Configuration

### Supported Networks

- Ethereum Mainnet
- Sepolia Testnet (recommended for testing)
- Polygon Mainnet
- Arbitrum

### Wallet Providers

- MetaMask
- WalletConnect
- Coinbase Wallet
- Rainbow Wallet
- And more via RainbowKit

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

1. Create components in the `components/` directory
2. Add custom hooks in the `hooks/` directory
3. Update types in the `types/` directory
4. Add utility functions in the `lib/` directory

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Security Considerations

- Always test on testnets before mainnet deployment
- Verify smart contract code
- Use proper access controls
- Implement proper validation
- Consider gas optimization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue on GitHub
- Join our Discord community
- Follow us on Twitter

## Roadmap

- [ ] Mobile app development
- [ ] Multi-token support
- [ ] Advanced analytics
- [ ] Social features
- [ ] Integration with DeFi protocols
- [ ] Governance token implementation# my-app
