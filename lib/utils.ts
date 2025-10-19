import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatEther(value: bigint) {
  return (Number(value) / 1e18).toFixed(4)
}

export function parseEther(value: string) {
  return BigInt(Math.floor(Number(value) * 1e18))
}

export function formatCelo(value: bigint) {
  return (Number(value) / 1e18).toFixed(4)
}

export function parseCelo(value: string) {
  return BigInt(Math.floor(Number(value) * 1e18))
}
