import { useEffect } from "react"
import Navigation from "@/components/navigation"
import { updateStreaks } from "@/lib/storage"
import ImprovedLeaderboard from "@/components/improved-leaderboard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Leaderboard - Rigeo",
  description: "View the top builders and creators on Rigeo. See who's climbing the ranks and get discovered by the community.",
  openGraph: {
    title: "Rigeo Leaderboard - Top Builders & Creators",
    description: "View the top builders and creators on Rigeo. See who's climbing the ranks and get discovered by the community.",
    images: ["/og-leaderboard.png"],
  },
  twitter: {
    title: "Rigeo Leaderboard - Top Builders & Creators",
    description: "View the top builders and creators on Rigeo. See who's climbing the ranks and get discovered by the community.",
    images: ["/og-leaderboard.png"],
  },
}

export default function LeaderboardPage() {
  useEffect(() => {
    const init = async () => {
      await updateStreaks()
    }
    
    init()
  }, [])

  return (
    <div className="w-full min-h-screen bg-[#F7F5F3] flex flex-col">
      <Navigation />
      <ImprovedLeaderboard />
    </div>
  )
}