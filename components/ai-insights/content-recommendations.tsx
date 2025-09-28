"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lightbulb, TrendingUp, Clock, Hash } from "lucide-react"

interface ContentRecommendation {
  id: string
  type: "topic" | "format" | "timing" | "hashtag"
  title: string
  description: string
  confidence: number
  impact: "high" | "medium" | "low"
  platform: string[]
}

const recommendations: ContentRecommendation[] = [
  {
    id: "1",
    type: "topic",
    title: "Behind-the-scenes content",
    description: "Your audience engages 40% more with behind-the-scenes posts. Consider showing your work process.",
    confidence: 92,
    impact: "high",
    platform: ["Instagram", "TikTok"],
  },
  {
    id: "2",
    type: "format",
    title: "Video content optimization",
    description: "Videos under 30 seconds perform 65% better on your accounts. Keep content concise and engaging.",
    confidence: 87,
    impact: "high",
    platform: ["TikTok", "Instagram"],
  },
  {
    id: "3",
    type: "timing",
    title: "Post during lunch hours",
    description: "Your audience is most active between 12-1 PM on weekdays. Schedule important posts during this time.",
    confidence: 78,
    impact: "medium",
    platform: ["Facebook", "X (Twitter)"],
  },
  {
    id: "4",
    type: "hashtag",
    title: "Trending hashtag opportunity",
    description: "#SustainableBusiness is trending in your industry. Use it in your next 3 posts for better reach.",
    confidence: 85,
    impact: "medium",
    platform: ["Instagram", "X (Twitter)"],
  },
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case "topic":
      return <Lightbulb className="h-4 w-4" />
    case "format":
      return <TrendingUp className="h-4 w-4" />
    case "timing":
      return <Clock className="h-4 w-4" />
    case "hashtag":
      return <Hash className="h-4 w-4" />
    default:
      return <Lightbulb className="h-4 w-4" />
  }
}

const getImpactColor = (impact: string) => {
  switch (impact) {
    case "high":
      return "bg-green-100 text-green-800 border-green-200"
    case "medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "low":
      return "bg-blue-100 text-blue-800 border-blue-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function ContentRecommendations() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          <span>AI Content Recommendations</span>
        </CardTitle>
        <CardDescription>Personalized suggestions to improve your content performance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((rec) => (
          <div key={rec.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">{getTypeIcon(rec.type)}</div>
                <div>
                  <h4 className="font-medium text-foreground">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                </div>
              </div>
              <Badge className={getImpactColor(rec.impact)}>{rec.impact} impact</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-sm">
                  <span className="text-muted-foreground">Confidence: </span>
                  <span className="font-medium text-foreground">{rec.confidence}%</span>
                </div>
                <div className="flex space-x-1">
                  {rec.platform.map((platform) => (
                    <Badge key={platform} variant="outline" className="text-xs">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>
              <Button size="sm" variant="outline">
                Apply
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
