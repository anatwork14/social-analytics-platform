"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const data = [
  { date: "Jan 1", instagram: 12000, facebook: 15000, twitter: 8000, tiktok: 5000 },
  { date: "Jan 8", instagram: 12500, facebook: 15200, twitter: 8100, tiktok: 5400 },
  { date: "Jan 15", instagram: 13200, facebook: 15800, twitter: 8050, tiktok: 6100 },
  { date: "Jan 22", instagram: 14100, facebook: 16500, twitter: 7900, tiktok: 6800 },
  { date: "Jan 29", instagram: 15000, facebook: 17200, twitter: 7800, tiktok: 7500 },
  { date: "Feb 5", instagram: 15600, facebook: 17800, twitter: 7750, tiktok: 8200 },
  { date: "Feb 12", instagram: 15891, facebook: 18432, twitter: 10908, tiktok: 8765 },
]

const chartConfig = {
  instagram: {
    label: "Instagram",
    color: "hsl(var(--chart-1))",
  },
  facebook: {
    label: "Facebook",
    color: "hsl(var(--chart-2))",
  },
  twitter: {
    label: "X (Twitter)",
    color: "hsl(var(--chart-3))",
  },
  tiktok: {
    label: "TikTok",
    color: "hsl(var(--chart-4))",
  },
}

export function FollowerGrowthChart() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle>Follower Growth Trends</CardTitle>
        <CardDescription>Track your audience growth across all platforms over the last 6 weeks</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorInstagram" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorFacebook" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTwitter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTiktok" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-4))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-4))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <YAxis axisLine={false} tickLine={false} className="text-xs text-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="facebook"
                stackId="1"
                stroke="hsl(var(--chart-2))"
                fill="url(#colorFacebook)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="instagram"
                stackId="1"
                stroke="hsl(var(--chart-1))"
                fill="url(#colorInstagram)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="twitter"
                stackId="1"
                stroke="hsl(var(--chart-3))"
                fill="url(#colorTwitter)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="tiktok"
                stackId="1"
                stroke="hsl(var(--chart-4))"
                fill="url(#colorTiktok)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
