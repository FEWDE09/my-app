'use client'

import { HeroSection, FeaturedCampaigns } from '@/components/homepage'
import { useCampaigns } from '@/hooks/useContract'
import { CampaignStats } from '@/types/campaign'

export default function Home() {
  const { campaigns, isLoading } = useCampaigns()

  // Calculate stats from real campaign data
  const stats: CampaignStats = {
    totalCampaigns: campaigns.length,
    totalRaised: campaigns.reduce((sum, c) => sum + c.raised, BigInt(0)),
    totalContributors: campaigns.reduce((sum, c) => sum + c.contributors.length, 0),
    successRate: campaigns.length > 0 ? Math.round((campaigns.filter(c => c.status === 2).length / campaigns.length) * 100) : 0
  }

  // Get latest campaigns for featured section
  const featuredCampaigns = campaigns.slice(-3).reverse()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading campaigns...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <HeroSection stats={stats} />
      <FeaturedCampaigns campaigns={featuredCampaigns} />
    </div>
  )
}