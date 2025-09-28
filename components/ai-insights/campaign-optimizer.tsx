"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Zap, Target, Calendar, DollarSign } from "lucide-react"

interface CampaignOptimization {
  id: string
  campaign_name: string
  current_performance: number
  predicted_improvement: number
  optimization_type: "budget" | "timing" | "audience" | "content"
  recommendation: string
  confidence: number
  estimated_roi: number
}

const optimizations: CampaignOptimization[] = [
  {
    id: "1",
    campaign_name: "Summer Product Launch",
    current_performance: 6.8,
    predicted_improvement: 23,
    optimization_type: "timing",
    recommendation: "Shift 40% of budget to 6-8 PM posting window for 35% better engagement",
    confidence: 87,
    estimated_roi: 2.4,
  },
  {
    id: "2",
    campaign_name: "Brand Awareness Q1",
    current_performance: 4.2,
    predicted_improvement: 31,
    optimization_type: "audience",
    recommendation: "Target 25-34 age group with interests in sustainability for higher conversion",
    confidence: 92,
    estimated_roi: 3.1,
  },
  {
    id: "3",
    campaign_name: "Holiday Sales Campaign",
    current_performance: 8.1,
    predicted_improvement: 18,
    optimization_type: "content",
    recommendation: "Use video content format - performs 45% better with your audience",
    confidence: 79,
    estimated_roi: 1.8,
  },
]

const getOptimizationIcon = (type: string) => {
  switch (type) {
    case "budget":
      return <DollarSign className="h-4 w-4" />
    case "timing":
      return <Calendar className="h-4 w-4" />
    case "audience":
      return <Target className="h-4 w-4" />
    case "content":
      return <Zap className="h-4 w-4" />
    default:
      return <Zap className="h-4 w-4" />
  }
}

export function CampaignOptimizer() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="h-5 w-5 text-primary" />
          <span>Campaign Optimizer</span>
        </CardTitle>
        <CardDescription>AI-powered recommendations to improve your campaign performance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {optimizations.map((opt) => (
          <div key={opt.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-medium text-foreground">{opt.campaign_name}</h4>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="p-1 rounded bg-primary/10 text-primary">
                    {getOptimizationIcon(opt.optimization_type)}
                  </div>
                  <Badge variant="outline" className="text-xs capitalize">
                    {opt.optimization_type}
                  </Badge>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 border-green-200">
                +{opt.predicted_improvement}% improvement
              </Badge>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{opt.recommendation}</p>

            <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
              <div>
                <div className="text-muted-foreground">Current Performance</div>
                <div className="font-semibold text-foreground">{opt.current_performance}%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Estimated ROI</div>
                <div className="font-semibold text-green-600">{opt.estimated_roi}x</div>
              </div>
              <div>
                <div className="text-muted-foreground">Confidence</div>
                <div className="font-semibold text-foreground">{opt.confidence}%</div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Implementation Confidence</span>
                <span className="font-medium text-foreground">{opt.confidence}%</span>
              </div>
              <Progress value={opt.confidence} className="h-2" />
            </div>

            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                View Details
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Apply Optimization
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
