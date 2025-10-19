'use client'

import { useState } from 'react'
import { useAccount, useBalance, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther, formatEther, formatAddress } from '@/lib/utils'
import { Campaign } from '@/types/campaign'
import { 
  Clock, 
  Share2, 
  Heart,
  ExternalLink,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

// Mock campaign data - in a real app, this would come from your smart contract
const mockCampaign: Campaign = {
  id: '1',
  title: 'Decentralized Social Media Platform',
  description: 'Building a censorship-resistant social media platform where users own their data and content. This revolutionary platform will empower users with complete control over their digital identity and social interactions.',
  creator: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
  goal: BigInt('500000000000000000000'), // 500 ETH
  raised: BigInt('320000000000000000000'), // 320 ETH
  deadline: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
  imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
  category: 'Technology',
  isActive: true
}

export default function CampaignDetailPage() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address })
  const { writeContract, data: hash, isPending } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })
  
  const [contributionAmount, setContributionAmount] = useState('')
  const [showContributionForm, setShowContributionForm] = useState(false)

  const progress = Number(mockCampaign.raised) / Number(mockCampaign.goal) * 100
  const daysLeft = Math.max(0, Math.ceil((mockCampaign.deadline - Date.now()) / (1000 * 60 * 60 * 24)))
  const isCreator = address?.toLowerCase() === mockCampaign.creator.toLowerCase()

  const handleContribute = async () => {
    if (!isConnected || !contributionAmount) return

    try {
      // In a real app, this would interact with your smart contract
      // For now, we'll simulate the transaction
      writeContract({
        address: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6', // Mock contract address
        abi: [], // Mock ABI
        functionName: 'contribute',
        args: [mockCampaign.id],
        value: parseEther(contributionAmount),
      })
    } catch (error) {
      console.error('Contribution failed:', error)
    }
  }

  const quickAmounts = ['0.1', '0.5', '1', '5']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Campaign Image */}
          <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden mb-6">
            <img 
              src={mockCampaign.imageUrl} 
              alt={mockCampaign.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Campaign Info */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{mockCampaign.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {mockCampaign.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{daysLeft} days left</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {mockCampaign.description}
            </p>

            {/* Creator Info */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-3">Created by</h3>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {mockCampaign.creator.slice(2, 4).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{formatAddress(mockCampaign.creator)}</p>
                  <p className="text-sm text-gray-600">Campaign Creator</p>
                </div>
                <button className="ml-auto text-blue-600 hover:text-blue-700 flex items-center space-x-1">
                  <span>View Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Updates Section */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-xl font-semibold mb-4">Campaign Updates</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Campaign Launched</span>
                  <span className="text-sm text-gray-500">2 days ago</span>
                </div>
                <p className="text-gray-700">
                  Thank you for your support! We&apos;re excited to share our vision with the community.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Contribution Card */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6 sticky top-8">
            <div className="text-center mb-6">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {formatEther(mockCampaign.raised)} ETH
              </div>
              <div className="text-gray-600">
                raised of {formatEther(mockCampaign.goal)} ETH goal
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <div className="text-sm text-gray-500 mt-2">
                {progress.toFixed(1)}% funded
              </div>
            </div>

            {isCreator ? (
              <div className="text-center">
                <AlertCircle className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <p className="text-gray-600">This is your campaign</p>
              </div>
            ) : (
              <>
                {!showContributionForm ? (
                  <button
                    onClick={() => setShowContributionForm(true)}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    disabled={!isConnected}
                  >
                    {!isConnected ? 'Connect Wallet to Contribute' : 'Contribute Now'}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contribution Amount (ETH)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.001"
                        value={contributionAmount}
                        onChange={(e) => setContributionAmount(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.1"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => setContributionAmount(amount)}
                          className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                        >
                          {amount} ETH
                        </button>
                      ))}
                    </div>

                    {balance && (
                      <div className="text-sm text-gray-600">
                        Balance: {formatEther(balance.value)} ETH
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <button
                        onClick={() => setShowContributionForm(false)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleContribute}
                        disabled={!contributionAmount || isPending || isConfirming}
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                      >
                        {isPending ? 'Confirming...' : isConfirming ? 'Processing...' : 'Contribute'}
                      </button>
                    </div>

                    {isSuccess && (
                      <div className="text-green-600 text-sm text-center">
                        Contribution successful!
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Days left</span>
                <span>{daysLeft}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Contributors</span>
                <span>127</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Last contribution</span>
                <span>2 hours ago</span>
              </div>
            </div>
          </div>

          {/* Share Card */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4">Share this campaign</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                <span>Share on Twitter</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                <span>Share on Facebook</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                <span>Copy Link</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}