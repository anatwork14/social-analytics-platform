"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Smile, Meh, Frown } from "lucide-react"

interface SentimentData {
  positive: number
  neutral: number
  negative: number
  total_mentions: number
}

const sentimentData: SentimentData = {
  positive: 68,
  neutral: 24,
  negative: 8,
  total_mentions: 1247,
}

export function SentimentWidget() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Smile className="h-5 w-5 text-primary" />
          <span>Sentiment Analysis</span>
        </CardTitle>
        <CardDescription>Public sentiment from comments and mentions (last 30 days)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-foreground">{sentimentData.total_mentions.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Total Mentions Analyzed</div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Smile className="w-5 h-5 text-green-500" />
              <span className="font-medium text-foreground">Positive</span>
            </div>
            <span className="text-sm font-semibold text-green-600">{sentimentData.positive}%</span>
          </div>
          <Progress value={sentimentData.positive} className="h-2 bg-secondary" />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Meh className="w-5 h-5 text-yellow-500" />
              <span className="font-medium text-foreground">Neutral</span>
            </div>
            <span className="text-sm font-semibold text-yellow-600">{sentimentData.neutral}%</span>
          </div>
          <Progress value={sentimentData.neutral} className="h-2 bg-secondary" />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Frown className="w-5 h-5 text-red-500" />
              <span className="font-medium text-foreground">Negative</span>
            </div>
            <span className="text-sm font-semibold text-red-600">{sentimentData.negative}%</span>
          </div>
          <Progress value={sentimentData.negative} className="h-2 bg-secondary" />
        </div>

        <div className="p-3 rounded-lg bg-green-50 border border-green-200">
          <div className="flex items-center space-x-2">
            <Smile className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">Overall Sentiment: Very Positive</span>
          </div>
          <p className="text-xs text-green-700 mt-1">
            Your audience sentiment is significantly above industry average. Keep up the great work!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
