"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const hours = ["6AM", "9AM", "12PM", "3PM", "6PM", "9PM"]

// Engagement intensity data (0-100)
const heatmapData = [
  [20, 35, 45, 60, 85, 70], // Monday
  [25, 40, 50, 65, 90, 75], // Tuesday
  [30, 45, 55, 70, 95, 80], // Wednesday
  [35, 50, 60, 75, 85, 70], // Thursday
  [25, 40, 45, 55, 70, 60], // Friday
  [15, 25, 35, 45, 60, 75], // Saturday
  [10, 20, 30, 40, 55, 70], // Sunday
]

const getIntensityColor = (value: number) => {
  if (value >= 80) return "bg-primary"
  if (value >= 60) return "bg-primary/80"
  if (value >= 40) return "bg-primary/60"
  if (value >= 20) return "bg-primary/40"
  return "bg-primary/20"
}

const getIntensityLabel = (value: number) => {
  if (value >= 80) return "Very High"
  if (value >= 60) return "High"
  if (value >= 40) return "Medium"
  if (value >= 20) return "Low"
  return "Very Low"
}

export function PostingTimeHeatmap() {
  const bestTime = { day: "Wednesday", hour: "6PM", value: 95 }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle>Optimal Posting Times</CardTitle>
        <CardDescription>Best times to post based on your audience engagement patterns</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">Best Time to Post</div>
            <div className="text-lg font-semibold text-foreground">
              {bestTime.day}s at {bestTime.hour}
            </div>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20">{bestTime.value}% engagement rate</Badge>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-7 gap-1 text-xs text-center text-muted-foreground mb-2">
            {days.map((day) => (
              <div key={day} className="font-medium">
                {day}
              </div>
            ))}
          </div>

          {hours.map((hour, hourIndex) => (
            <div key={hour} className="flex items-center gap-1">
              <div className="w-12 text-xs text-muted-foreground text-right">{hour}</div>
              <div className="grid grid-cols-7 gap-1 flex-1">
                {days.map((day, dayIndex) => {
                  const value = heatmapData[dayIndex][hourIndex]
                  return (
                    <div
                      key={`${day}-${hour}`}
                      className={`h-8 rounded ${getIntensityColor(value)} flex items-center justify-center cursor-pointer transition-all hover:scale-105`}
                      title={`${day} ${hour}: ${value}% engagement (${getIntensityLabel(value)})`}
                    >
                      <span className="text-xs font-medium text-white opacity-75">{value}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Low Engagement</span>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded bg-primary/20"></div>
            <div className="w-3 h-3 rounded bg-primary/40"></div>
            <div className="w-3 h-3 rounded bg-primary/60"></div>
            <div className="w-3 h-3 rounded bg-primary/80"></div>
            <div className="w-3 h-3 rounded bg-primary"></div>
          </div>
          <span>High Engagement</span>
        </div>
      </CardContent>
    </Card>
  )
}
