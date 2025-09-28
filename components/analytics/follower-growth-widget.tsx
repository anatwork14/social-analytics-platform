"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, TrendingUp } from "lucide-react"

interface FollowerData {
  platform: string
  color: string
  current: number
  growth: number
  percentage: number
}

const followerData: FollowerData[] = [
  {
    platform: "Instagram",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
    current: 15891,
    growth: 1247,
    percentage: 8.5,
  },
  { platform: "Facebook", color: "bg-blue-500", current: 18432, growth: 892, percentage: 5.1 },
  { platform: "X (Twitter)", color: "bg-black", current: 10908, growth: -234, percentage: -2.1 },
  { platform: "TikTok", color: "bg-black", current: 8765, growth: 2341, percentage: 36.4 },
  { platform: "YouTube", color: "bg-red-500", current: 5432, growth: 567, percentage: 11.7 },
]

export function FollowerGrowthWidget() {
  const totalFollowers = followerData.reduce((sum, platform) => sum + platform.current, 0)
  const totalGrowth = followerData.reduce((sum, platform) => sum + platform.growth, 0)

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-primary" />
          <span>Follower Growth</span>
        </CardTitle>
        <CardDescription>30-day follower growth across all platforms</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-foreground">{totalFollowers.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Followers</div>
            </div>
            <div className="text-right">
              <div className="flex items-center text-green-600">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="font-semibold">+{totalGrowth.toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground">This month</div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {followerData.map((platform) => (
            <div key={platform.platform} className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${platform.color}`}></div>
                <div>
                  <div className="font-medium text-foreground">{platform.platform}</div>
                  <div className="text-sm text-muted-foreground">{platform.current.toLocaleString()} followers</div>
                </div>
              </div>
              <div className="text-right">
                <Badge
                  variant={platform.growth > 0 ? "default" : "destructive"}
                  className={platform.growth > 0 ? "bg-green-100 text-green-800 border-green-200" : ""}
                >
                  {platform.growth > 0 ? "+" : ""}
                  {platform.growth.toLocaleString()}
                </Badge>
                <div className="text-xs text-muted-foreground mt-1">
                  {platform.percentage > 0 ? "+" : ""}
                  {platform.percentage}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
