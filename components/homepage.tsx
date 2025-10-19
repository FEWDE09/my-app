'use client'

import Link from 'next/link'
import { Users, Clock, ArrowRight } from 'lucide-react'
import { Campaign, CampaignStats } from '@/types/campaign'
import { formatEther } from '@/lib/utils'

interface HeroSectionProps {
  stats: CampaignStats
}

export function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Fund the Future with{' '}
            <span className="text-yellow-300">Web3</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Decentralized crowdfunding platform where creators and supporters connect 
            through blockchain technology. No intermediaries, just trust and transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/campaigns"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Explore Campaigns</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/create"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Start Your Campaign
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold">{stats.totalCampaigns}</div>
            <div className="text-blue-100">Active Campaigns</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{formatEther(stats.totalRaised)} CELO</div>
            <div className="text-blue-100">Total Raised</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{stats.totalContributors}</div>
            <div className="text-blue-100">Contributors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{stats.successRate}%</div>
            <div className="text-blue-100">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface CampaignCardProps {
  campaign: Campaign
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = Number(campaign.raised) / Number(campaign.goal) * 100
  const daysLeft = Math.max(0, Math.ceil((campaign.deadline - Date.now()) / (1000 * 60 * 60 * 24)))

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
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
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">{campaign.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{campaign.description}</p>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>{formatEther(campaign.raised)} CELO raised</span>
              <span>{formatEther(campaign.goal)} CELO goal</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{daysLeft} days left</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>by {campaign.creator.slice(0, 6)}...{campaign.creator.slice(-4)}</span>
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

interface FeaturedCampaignsProps {
  campaigns: Campaign[]
}

export function FeaturedCampaigns({ campaigns }: FeaturedCampaignsProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Campaigns</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover innovative projects that are making a difference. 
            Support creators and be part of the decentralized future.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            href="/campaigns"
            className="inline-flex items-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <span>View All Campaigns</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
