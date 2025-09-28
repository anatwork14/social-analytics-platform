"use client"

import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, LinkIcon, Search, CheckCircle, AlertCircle } from "lucide-react"
import { useState } from "react"

export default function AddFanpagePage() {
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    // Simulate analysis progress
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnalyzing(false)
          return 100
        }
        return prev + 10
      })
    }, 3000)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Add Facebook Fanpage</h1>
          <p className="text-muted-foreground mt-1">
            Analyze any Facebook fanpage to get detailed insights and competitive intelligence
          </p>
        </div>

        {/* URL Input Section */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <LinkIcon className="h-5 w-5" />
              <span>Fanpage URL</span>
            </CardTitle>
            <CardDescription>
              Enter the Facebook fanpage URL you want to analyze. Analysis takes approximately 30 minutes for new pages.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fanpage-url">Facebook Page URL</Label>
              <div className="flex space-x-2">
                <Input
                  id="fanpage-url"
                  placeholder="https://www.facebook.com/pagename"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={handleAnalyze}
                  disabled={!url || isAnalyzing}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Analyze
                </Button>
              </div>
            </div>

            {isAnalyzing && (
              <div className="space-y-3 p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary animate-spin" />
                  <span className="text-sm font-medium">Analyzing fanpage...</span>
                </div>
                <Progress value={analysisProgress} className="w-full" />
                <p className="text-xs text-muted-foreground">
                  This process may take up to 30 minutes for comprehensive analysis
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recently Analyzed Pages */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Recently Analyzed Pages</CardTitle>
            <CardDescription>Your recent fanpage analyses and their status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">FB</span>
                  </div>
                  <div>
                    <p className="font-medium">Nike Football</p>
                    <p className="text-sm text-muted-foreground">facebook.com/nikefootball</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Complete
                  </Badge>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">CC</span>
                  </div>
                  <div>
                    <p className="font-medium">Coca-Cola</p>
                    <p className="text-sm text-muted-foreground">facebook.com/cocacola</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <Clock className="h-3 w-3 mr-1" />
                    Processing
                  </Badge>
                  <Button variant="outline" size="sm" disabled>
                    View
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">ST</span>
                  </div>
                  <div>
                    <p className="font-medium">Starbucks</p>
                    <p className="text-sm text-muted-foreground">facebook.com/starbucks</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-red-100 text-red-800">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Failed
                  </Badge>
                  <Button variant="outline" size="sm">
                    Retry
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Features */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Engagement Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Likes, comments, shares by time</li>
                <li>• Engagement rate trends</li>
                <li>• Peak activity hours</li>
                <li>• Audience interaction patterns</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Content Intelligence</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Post categorization by topic</li>
                <li>• Ad vs organic content filtering</li>
                <li>• Content series identification</li>
                <li>• Performance by content type</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Market Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Trending topics detection</li>
                <li>• Competitor comparison</li>
                <li>• Audience sentiment analysis</li>
                <li>• Strategic recommendations</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
