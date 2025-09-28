"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Heart, MessageCircle, Share2 } from "lucide-react"

interface EngagementData {
  platform: string
  color: string
  likes: number
  comments: number
  shares: number
  engagement_rate: number
  trend: number
}

const engagementData: EngagementData[] = [
  {
    platform: "Instagram",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
    likes: 12450,
    comments: 892,
    shares: 234,
    engagement_rate: 8.7,
    trend: 12.3,
  },
  {
    platform: "Facebook",
    color: "bg-blue-500",
    likes: 8920,
    comments: 456,
    shares: 678,
    engagement_rate: 6.2,
    trend: 5.8,
  },
  {
    platform: "X (Twitter)",
    color: "bg-black",
    likes: 5670,
    comments: 234,
    shares: 890,
    engagement_rate: 4.1,
    trend: -2.4,
  },
  {
    platform: "TikTok",
    color: "bg-black",
    likes: 23400,
    comments: 1200,
    shares: 567,
    engagement_rate: 15.2,
    trend: 28.9,
  },
]

export function EngagementWidget() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Heart className="h-5 w-5 text-primary" />
          <span>Engagement Overview</span>
        </CardTitle>
        <CardDescription>Platform engagement metrics for the last 30 days</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {engagementData.map((platform) => (
          <div key={platform.platform} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded ${platform.color}`}></div>
                <span className="font-medium text-foreground">{platform.platform}</span>
              </div>
              <Badge
                variant={platform.trend > 0 ? "default" : "destructive"}
                className={platform.trend > 0 ? "bg-green-100 text-green-800 border-green-200" : ""}
              >
                {platform.trend > 0 ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1" />
                )}
                {platform.trend > 0 ? "+" : ""}
                {platform.trend}%
              </Badge>
            </div>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Heart className="w-4 h-4 text-red-500 mr-1" />
                </div>
                <div className="font-semibold text-foreground">{platform.likes.toLocaleString()}</div>
                <div className="text-muted-foreground">Likes</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <MessageCircle className="w-4 h-4 text-blue-500 mr-1" />
                </div>
                <div className="font-semibold text-foreground">{platform.comments.toLocaleString()}</div>
                <div className="text-muted-foreground">Comments</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Share2 className="w-4 h-4 text-green-500 mr-1" />
                </div>
                <div className="font-semibold text-foreground">{platform.shares.toLocaleString()}</div>
                <div className="text-muted-foreground">Shares</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-primary">{platform.engagement_rate}%</div>
                <div className="text-muted-foreground">Rate</div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
