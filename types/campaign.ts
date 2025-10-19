export enum CampaignStatus {
  ACTIVE = 0,
  DELETED = 1,
  SUCCESSFUL = 2,
  UNSUCCEEDED = 3
}

export interface Campaign {
  id: string
  title: string
  description: string
  creator: string
  goal: bigint
  raised: bigint
  deadline: number
  imageUrl: string
  category: string
  isActive: boolean
  status: CampaignStatus
  startsAt: number
  endsAt: number
  contributors: string[]
  contributionAmounts: bigint[]
}

export interface CampaignStats {
  totalCampaigns: number
  totalRaised: bigint
  totalContributors: number
  successRate: number
}
