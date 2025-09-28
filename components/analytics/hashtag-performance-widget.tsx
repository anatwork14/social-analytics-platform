"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Hash, TrendingUp, TrendingDown } from "lucide-react"

interface HashtagData {
  tag: string
  mentions: number
  engagement: number
  trend: number
  platforms: string[]
}

const hashtagData: HashtagData[] = [
  {
    tag: "socialmedia",
    mentions: 1247,
    engagement: 8.9,
    trend: 15.2,
    platforms: ["Instagram", "X (Twitter)", "TikTok"],
  },
  {
    tag: "marketing",
    mentions: 892,
    engagement: 7.3,
    trend: 8.7,
    platforms: ["Facebook", "Instagram"],
  },
  {
    tag: "digitalmarketing",
    mentions: 567,
    engagement: 6.1,
    trend: -2.4,
    platforms: ["X (Twitter)", "Facebook"],
  },
  {
    tag: "contentcreator",
    mentions: 1089,
    engagement: 12.4,
    trend: 23.8,
    platforms: ["TikTok", "Instagram"],
  },
  {
    tag: "branding",
    mentions: 445,
    engagement: 5.8,
    trend: 4.2,
    platforms: ["Instagram", "Facebook"],
  },
]

export function HashtagPerformanceWidget() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Hash className="h-5 w-5 text-primary" />
          <span>Hashtag Performance</span>
        </CardTitle>
        <CardDescription>Top performing hashtags from your recent posts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {hashtagData.map((hashtag) => (
          <div key={hashtag.tag} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Hash className="w-4 h-4 text-primary" />
                <span className="font-medium text-foreground">#{hashtag.tag}</span>
              </div>
              <Badge
                variant={hashtag.trend > 0 ? "default" : "destructive"}
                className={hashtag.trend > 0 ? "bg-green-100 text-green-800 border-green-200" : ""}
              >
                {hashtag.trend > 0 ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1" />
                )}
                {hashtag.trend > 0 ? "+" : ""}
                {hashtag.trend}%
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm mb-3">
              <div>
                <div className="font-semibold text-foreground">{hashtag.mentions.toLocaleString()}</div>
                <div className="text-muted-foreground">Mentions</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">{hashtag.engagement}%</div>
                <div className="text-muted-foreground">Engagement</div>
              </div>
              <div>
                <div className="font-semibold text-foreground">{hashtag.platforms.length}</div>
                <div className="text-muted-foreground">Platforms</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {hashtag.platforms.map((platform) => (
                <Badge key={platform} variant="outline" className="text-xs">
                  {platform}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
