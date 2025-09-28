"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Shield, TrendingDown, MessageSquare } from "lucide-react"

interface CrisisAlert {
  id: string
  type: "sentiment" | "engagement" | "mention" | "competitor"
  severity: "high" | "medium" | "low"
  title: string
  description: string
  platform: string
  detected_at: string
  action_required: boolean
}

const alerts: CrisisAlert[] = [
  {
    id: "1",
    type: "sentiment",
    severity: "medium",
    title: "Negative sentiment spike detected",
    description: "15% increase in negative comments on your latest Instagram post about pricing changes.",
    platform: "Instagram",
    detected_at: "2 hours ago",
    action_required: true,
  },
  {
    id: "2",
    type: "engagement",
    severity: "low",
    title: "Engagement drop on Facebook",
    description: "Your Facebook posts are receiving 25% fewer interactions than usual this week.",
    platform: "Facebook",
    detected_at: "6 hours ago",
    action_required: false,
  },
  {
    id: "3",
    type: "mention",
    severity: "high",
    title: "Unusual mention activity",
    description: "Significant increase in brand mentions with negative context across Twitter. Potential PR issue.",
    platform: "X (Twitter)",
    detected_at: "30 minutes ago",
    action_required: true,
  },
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "high":
      return "bg-red-100 text-red-800 border-red-200"
    case "medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "low":
      return "bg-blue-100 text-blue-800 border-blue-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "sentiment":
      return <MessageSquare className="h-4 w-4" />
    case "engagement":
      return <TrendingDown className="h-4 w-4" />
    case "mention":
      return <AlertTriangle className="h-4 w-4" />
    case "competitor":
      return <Shield className="h-4 w-4" />
    default:
      return <AlertTriangle className="h-4 w-4" />
  }
}

export function CrisisAlerts() {
  const highPriorityAlerts = alerts.filter((alert) => alert.severity === "high").length

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-primary" />
            <span>Crisis Detection</span>
          </div>
          {highPriorityAlerts > 0 && (
            <Badge className="bg-red-100 text-red-800 border-red-200">{highPriorityAlerts} high priority</Badge>
          )}
        </CardTitle>
        <CardDescription>AI-powered monitoring for potential PR issues and engagement problems</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="font-medium text-foreground mb-2">All Clear</h3>
            <p className="text-sm text-muted-foreground">
              No crisis alerts detected. Your social media presence is healthy.
            </p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-lg ${
                      alert.severity === "high"
                        ? "bg-red-100 text-red-600"
                        : alert.severity === "medium"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {getTypeIcon(alert.type)}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{alert.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                    <div className="flex items-center space-x-2 mt-2 text-xs text-muted-foreground">
                      <span>{alert.platform}</span>
                      <span>•</span>
                      <span>{alert.detected_at}</span>
                    </div>
                  </div>
                </div>
                <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
              </div>
              {alert.action_required && (
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Take Action
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
