'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import Link from 'next/link'
import { formatAddress, formatEther } from '@/lib/utils'
import { Campaign } from '@/types/campaign'
import { 
  User, 
  Calendar, 
  TrendingUp, 
  Heart, 
  Settings,
  Plus,
  ExternalLink,
  Clock,
  DollarSign
} from 'lucide-react'

// Removed unused interface

// Mock data - in a real app, this would come from your smart contract
const mockCampaigns: Campaign[] = [
  {
    id: '1',
    title: 'Decentralized Social Media Platform',
    description: 'Building a censorship-resistant social media platform where users own their data and content.',
    creator: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
    goal: BigInt('500000000000000000000'), // 500 ETH
    raised: BigInt('320000000000000000000'), // 320 ETH
    deadline: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
    category: 'Technology',
    isActive: true
  }
]

const mockContributions = [
  {
    campaignId: '2',
    campaignTitle: 'Green Energy Blockchain Initiative',
    amount: BigInt('1000000000000000000'), // 1 ETH
    timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000 // 2 days ago
  },
  {
    campaignId: '3',
    campaignTitle: 'NFT Art Gallery for Emerging Artists',
    amount: BigInt('500000000000000000'), // 0.5 ETH
    timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000 // 5 days ago
  }
]

export default function UserProfile() {
  const { address, isConnected } = useAccount()
  const [activeTab, setActiveTab] = useState<'campaigns' | 'contributions'>('campaigns')

  if (!isConnected) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Connect Your Wallet</h1>
          <p className="text-gray-600 mb-6">
            Please connect your wallet to view your profile
          </p>
        </div>
      </div>
    )
  }

  const userCampaigns = mockCampaigns.filter(c => c.creator.toLowerCase() === address?.toLowerCase())
  const totalRaised = userCampaigns.reduce((sum, c) => sum + c.raised, BigInt(0))
  const totalContributed = mockContributions.reduce((sum, c) => sum + c.amount, BigInt(0))

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {address?.slice(2, 4).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{formatAddress(address!)}</h1>
              <p className="text-gray-600">Web3 Creator & Supporter</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined Dec 2024</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{userCampaigns.length} campaigns</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Settings className="w-5 h-5" />
            </button>
            <Link
              href="/create"
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create Campaign</span>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 pt-6 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{userCampaigns.length}</div>
            <div className="text-gray-600">Campaigns Created</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{formatEther(totalRaised)} ETH</div>
            <div className="text-gray-600">Total Raised</div>
          </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{mockContributions.length}</div>
              <div className="text-gray-600">Contributions Made</div>
            </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{formatEther(totalContributed)} ETH</div>
            <div className="text-gray-600">Total Contributed</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border mb-6">
        <div className="border-b">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'campaigns'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              My Campaigns ({userCampaigns.length})
            </button>
            <button
              onClick={() => setActiveTab('contributions')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'contributions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              My Contributions ({mockContributions.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'campaigns' ? (
            <CampaignsTab campaigns={userCampaigns} />
          ) : (
            <ContributionsTab contributions={mockContributions} />
          )}
        </div>
      </div>
    </div>
  )
}

interface CampaignsTabProps {
  campaigns: Campaign[]
}

function CampaignsTab({ campaigns }: CampaignsTabProps) {
  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12">
        <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No campaigns yet</h3>
        <p className="text-gray-600 mb-6">
          Create your first campaign and start raising funds from the community
        </p>
        <Link
          href="/create"
          className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Campaign</span>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {campaigns.map((campaign) => (
        <CampaignCard key={campaign.id} campaign={campaign} />
      ))}
    </div>
  )
}

interface ContributionsTabProps {
  contributions: Array<{
    campaignId: string
    campaignTitle: string
    amount: bigint
    timestamp: number
  }>
}

function ContributionsTab({ contributions }: ContributionsTabProps) {
  if (contributions.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No contributions yet</h3>
        <p className="text-gray-600 mb-6">
          Support creators by contributing to their campaigns
        </p>
        <Link
          href="/campaigns"
          className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <span>Browse Campaigns</span>
          <ExternalLink className="w-5 h-5" />
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {contributions.map((contribution, index) => (
        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              {contribution.campaignTitle.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h4 className="font-medium text-gray-900">{contribution.campaignTitle}</h4>
              <p className="text-sm text-gray-600">
                {new Date(contribution.timestamp).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-gray-900">{formatEther(contribution.amount)} ETH</div>
            <Link
              href={`/campaigns/${contribution.campaignId}`}
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
            >
              <span>View Campaign</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}

interface CampaignCardProps {
  campaign: Campaign
}

function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = Number(campaign.raised) / Number(campaign.goal) * 100
  const daysLeft = Math.max(0, Math.ceil((campaign.deadline - Date.now()) / (1000 * 60 * 60 * 24)))

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-video bg-gray-200 relative">
        <img 
          src={campaign.imageUrl} 
          alt={campaign.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium">
          {campaign.category}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{campaign.title}</h3>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{formatEther(campaign.raised)} ETH</span>
              <span className="text-gray-500">of {formatEther(campaign.goal)} ETH</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <div className="text-right text-sm text-gray-500 mt-1">
              {progress.toFixed(1)}% funded
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{daysLeft} days left</span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4" />
              <span>{campaign.isActive ? 'Active' : 'Ended'}</span>
            </div>
          </div>
        </div>
        
        <Link
          href={`/campaigns/${campaign.id}`}
          className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
        >
          View Campaign
        </Link>
      </div>
    </div>
  )
}
