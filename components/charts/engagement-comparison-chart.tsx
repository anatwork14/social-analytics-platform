"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const data = [
  { platform: "Instagram", likes: 12450, comments: 892, shares: 234 },
  { platform: "Facebook", likes: 8920, comments: 456, shares: 678 },
  { platform: "X (Twitter)", likes: 5670, comments: 234, shares: 890 },
  { platform: "TikTok", likes: 23400, comments: 1200, shares: 567 },
  { platform: "YouTube", likes: 7800, comments: 345, shares: 123 },
]

const chartConfig = {
  likes: {
    label: "Likes",
    color: "hsl(var(--chart-1))",
  },
  comments: {
    label: "Comments",
    color: "hsl(var(--chart-2))",
  },
  shares: {
    label: "Shares",
    color: "hsl(var(--chart-3))",
  },
}

export function EngagementComparisonChart() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle>Engagement Comparison</CardTitle>
        <CardDescription>Compare engagement metrics across all platforms for the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="platform" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <YAxis axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="likes" fill="hsl(var(--chart-1))" radius={[0, 0, 4, 4]} />
              <Bar dataKey="comments" fill="hsl(var(--chart-2))" radius={[0, 0, 4, 4]} />
              <Bar dataKey="shares" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
