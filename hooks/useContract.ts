'use client'

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { CROWDFUNDING_ABI, CROWDFUNDING_CONTRACT_ADDRESS } from '@/lib/contract'
import { Campaign, CampaignStatus } from '@/types/campaign'
import { parseEther } from '@/lib/utils'

// Hook to get all campaigns
export function useCampaigns() {
  const { data: campaigns, isLoading, error } = useReadContract({
    address: CROWDFUNDING_CONTRACT_ADDRESS as `0x${string}`,
    abi: CROWDFUNDING_ABI,
    functionName: 'getAllCampaigns',
  })

  const formattedCampaigns: Campaign[] = campaigns ? campaigns.map((campaign: any) => ({
    id: campaign.id.toString(),
    title: campaign.title,
    description: campaign.description,
    creator: campaign.campaignCreator,
    goal: campaign.goal,
    raised: campaign.totalContributions,
    deadline: Number(campaign.endsAt) * 1000, // Convert to milliseconds
    imageUrl: campaign.imageURI,
    category: 'General', // Contract doesn't have category, using default
    isActive: campaign.status === CampaignStatus.ACTIVE,
    status: campaign.status as CampaignStatus,
    startsAt: Number(campaign.startsAt) * 1000,
    endsAt: Number(campaign.endsAt) * 1000,
    contributors: campaign.contributors,
    contributionAmounts: campaign.contributionAmounts
  })) : []

  return {
    campaigns: formattedCampaigns,
    isLoading,
    error
  }
}

// Hook to get a specific campaign
export function useCampaign(campaignId: string) {
  const { data: campaignData, isLoading, error } = useReadContract({
    address: CROWDFUNDING_CONTRACT_ADDRESS as `0x${string}`,
    abi: CROWDFUNDING_ABI,
    functionName: 'getCampaignDetails',
    args: [BigInt(campaignId)],
  })

  const campaign: Campaign | null = campaignData ? {
    id: campaignData[0].toString(),
    title: campaignData[2],
    description: campaignData[3],
    creator: campaignData[1],
    goal: campaignData[5],
    raised: campaignData[9],
    deadline: Number(campaignData[7]) * 1000,
    imageUrl: campaignData[4],
    category: 'General',
    isActive: campaignData[8] === CampaignStatus.ACTIVE,
    status: campaignData[8] as CampaignStatus,
    startsAt: Number(campaignData[6]) * 1000,
    endsAt: Number(campaignData[7]) * 1000,
    contributors: campaignData[10],
    contributionAmounts: campaignData[11]
  } : null

  return {
    campaign,
    isLoading,
    error
  }
}

// Hook to create a campaign
export function useCreateCampaign() {
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const createCampaign = async (campaignData: {
    title: string
    description: string
    goal: string
    deadline: string
    imageUrl: string
  }) => {
    try {
      await writeContract({
        address: CROWDFUNDING_CONTRACT_ADDRESS as `0x${string}`,
        abi: CROWDFUNDING_ABI,
        functionName: 'createCampaign',
        args: [
          campaignData.title,
          campaignData.description,
          campaignData.imageUrl,
          parseEther(campaignData.goal),
          BigInt(Math.floor(new Date(campaignData.deadline).getTime() / 1000))
        ],
      })
    } catch (err) {
      console.error('Failed to create campaign:', err)
      throw err
    }
  }

  return {
    createCampaign,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash
  }
}

// Hook to contribute to a campaign
export function useContribute() {
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const contribute = async (campaignId: string, amount: string) => {
    try {
      await writeContract({
        address: CROWDFUNDING_CONTRACT_ADDRESS as `0x${string}`,
        abi: CROWDFUNDING_ABI,
        functionName: 'contribute',
        args: [BigInt(campaignId)],
        value: parseEther(amount),
      })
    } catch (err) {
      console.error('Failed to contribute:', err)
      throw err
    }
  }

  return {
    contribute,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash
  }
}

// Hook to withdraw funds (for campaign creators)
export function useWithdrawFunds() {
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const withdrawFunds = async (campaignId: string) => {
    try {
      await writeContract({
        address: CROWDFUNDING_CONTRACT_ADDRESS as `0x${string}`,
        abi: CROWDFUNDING_ABI,
        functionName: 'withdrawFunds',
        args: [BigInt(campaignId)],
      })
    } catch (err) {
      console.error('Failed to withdraw funds:', err)
      throw err
    }
  }

  return {
    withdrawFunds,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash
  }
}

// Hook to delete a campaign
export function useDeleteCampaign() {
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const deleteCampaign = async (campaignId: string) => {
    try {
      await writeContract({
        address: CROWDFUNDING_CONTRACT_ADDRESS as `0x${string}`,
        abi: CROWDFUNDING_ABI,
        functionName: 'deleteCampaign',
        args: [BigInt(campaignId)],
      })
    } catch (err) {
      console.error('Failed to delete campaign:', err)
      throw err
    }
  }

  return {
    deleteCampaign,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash
  }
}
