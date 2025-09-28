"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Eye, Heart, MessageCircle } from "lucide-react"

interface ContentData {
  id: string
  title: string
  platform: string
  type: "image" | "video" | "text"
  views: number
  likes: number
  comments: number
  engagement_rate: number
  posted_at: string
}

const contentData: ContentData[] = [
  {
    id: "1",
    title: "Summer Marketing Campaign Launch",
    platform: "Instagram",
    type: "video",
    views: 12450,
    likes: 892,
    comments: 67,
    engagement_rate: 7.8,
    posted_at: "2 hours ago",
  },
  {
    id: "2",
    title: "Behind the Scenes: Product Development",
    platform: "TikTok",
    type: "video",
    views: 23400,
    likes: 1890,
    comments: 234,
    engagement_rate: 9.1,
    posted_at: "5 hours ago",
  },
  {
    id: "3",
    title: "Customer Success Story Feature",
    platform: "Facebook",
    type: "image",
    views: 8920,
    likes: 456,
    comments: 89,
    engagement_rate: 6.1,
    posted_at: "1 day ago",
  },
  {
    id: "4",
    title: "Industry Insights Thread",
    platform: "X (Twitter)",
    type: "text",
    views: 5670,
    likes: 234,
    comments: 45,
    engagement_rate: 4.9,
    posted_at: "2 days ago",
  },
]

export function ContentPerformanceWidget() {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return "🎥"
      case "image":
        return "📸"
      case "text":
        return "📝"
      default:
        return "📄"
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return "bg-gradient-to-r from-purple-500 to-pink-500"
      case "Facebook":
        return "bg-blue-500"
      case "X (Twitter)":
        return "bg-black"
      case "TikTok":
        return "bg-black"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-primary" />
          <span>Top Performing Content</span>
        </CardTitle>
        <CardDescription>Your best performing posts from the last 7 days</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {contentData.map((content) => (
          <div key={content.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{getTypeIcon(content.type)}</div>
                <div>
                  <h4 className="font-medium text-foreground text-sm">{content.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className={`w-3 h-3 rounded ${getPlatformColor(content.platform)}`}></div>
                    <span className="text-xs text-muted-foreground">{content.platform}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{content.posted_at}</span>
                  </div>
                </div>
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                {content.engagement_rate}% engagement
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium text-foreground">{content.views.toLocaleString()}</span>
                <span className="text-muted-foreground">views</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span className="font-medium text-foreground">{content.likes.toLocaleString()}</span>
                <span className="text-muted-foreground">likes</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-foreground">{content.comments.toLocaleString()}</span>
                <span className="text-muted-foreground">comments</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
