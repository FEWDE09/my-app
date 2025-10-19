'use client'

import Link from 'next/link'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import { formatAddress } from '@/lib/utils'
import { 
  Home, 
  Search, 
  Plus, 
  User, 
  TrendingUp,
  Wallet
} from 'lucide-react'

export default function Navbar() {
  const { address, isConnected } = useAccount()

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">CrowdFund</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <Link 
              href="/campaigns" 
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
            >
              <Search className="w-4 h-4" />
              <span>Campaigns</span>
            </Link>
            <Link 
              href="/create" 
              className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </Link>
            {isConnected && (
              <Link 
                href="/profile" 
                className="text-gray-700 hover:text-blue-600 transition-colors flex items-center space-x-1"
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </Link>
            )}
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected && (
              <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600">
                <Wallet className="w-4 h-4" />
                <span>{formatAddress(address!)}</span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </nav>
  )
}
