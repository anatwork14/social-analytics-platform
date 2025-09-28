"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, AlertTriangle } from "lucide-react"

interface PredictionData {
  metric: string
  current: number
  predicted: number
  confidence: number
  trend: "up" | "down" | "stable"
  timeframe: string
}

const predictions: PredictionData[] = [
  {
    metric: "Follower Growth",
    current: 45231,
    predicted: 48500,
    confidence: 89,
    trend: "up",
    timeframe: "Next 30 days",
  },
  {
    metric: "Engagement Rate",
    current: 8.4,
    predicted: 9.2,
    confidence: 76,
    trend: "up",
    timeframe: "Next 2 weeks",
  },
  {
    metric: "Reach",
    current: 892000,
    predicted: 850000,
    confidence: 82,
    trend: "down",
    timeframe: "Next 30 days",
  },
  {
    metric: "Content Performance",
    current: 7.8,
    predicted: 8.1,
    confidence: 71,
    trend: "up",
    timeframe: "Next week",
  },
]

export function PerformancePredictions() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Target className="h-5 w-5 text-primary" />
          <span>Performance Predictions</span>
        </CardTitle>
        <CardDescription>AI-powered forecasts based on your historical data and trends</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {predictions.map((prediction) => (
          <div key={prediction.metric} className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">{prediction.metric}</h4>
                <p className="text-sm text-muted-foreground">{prediction.timeframe}</p>
              </div>
              <Badge
                variant={
                  prediction.trend === "up" ? "default" : prediction.trend === "down" ? "destructive" : "secondary"
                }
                className={
                  prediction.trend === "up"
                    ? "bg-green-100 text-green-800 border-green-200"
                    : prediction.trend === "down"
                      ? ""
                      : "bg-yellow-100 text-yellow-800 border-yellow-200"
                }
              >
                {prediction.trend === "up" ? (
                  <TrendingUp className="w-3 h-3 mr-1" />
                ) : prediction.trend === "down" ? (
                  <AlertTriangle className="w-3 h-3 mr-1" />
                ) : (
                  <div className="w-3 h-3 mr-1 rounded-full bg-current" />
                )}
                {prediction.trend}
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Current</div>
                <div className="font-semibold text-foreground">
                  {typeof prediction.current === "number" && prediction.current > 1000
                    ? prediction.current.toLocaleString()
                    : prediction.current}
                  {prediction.metric.includes("Rate") || prediction.metric.includes("Performance") ? "%" : ""}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Predicted</div>
                <div className="font-semibold text-foreground">
                  {typeof prediction.predicted === "number" && prediction.predicted > 1000
                    ? prediction.predicted.toLocaleString()
                    : prediction.predicted}
                  {prediction.metric.includes("Rate") || prediction.metric.includes("Performance") ? "%" : ""}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Change</div>
                <div
                  className={`font-semibold ${
                    prediction.predicted > prediction.current ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {prediction.predicted > prediction.current ? "+" : ""}
                  {(((prediction.predicted - prediction.current) / prediction.current) * 100).toFixed(1)}%
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Confidence</span>
                <span className="font-medium text-foreground">{prediction.confidence}%</span>
              </div>
              <Progress value={prediction.confidence} className="h-2" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
