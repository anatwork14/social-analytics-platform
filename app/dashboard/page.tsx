import { DashboardLayout } from "@/components/dashboard/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, MessageSquare, Heart, Share } from "lucide-react"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Competitive Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Overview of analyzed fanpages and market intelligence insights.
            </p>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
            Last updated: 2 minutes ago
          </Badge>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Analyzed Pages</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">23</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                <span className="text-green-500">+5</span>
                <span className="ml-1">this month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Engagement Rate</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">6.8%</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                <span className="text-green-500">+1.2%</span>
                <span className="ml-1">vs last period</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Trending Topics</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                <span className="text-green-500">+3</span>
                <span className="ml-1">new this week</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Market Reach</CardTitle>
              <Share className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">15.2M</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                <span className="text-green-500">+8.4%</span>
                <span className="ml-1">total followers</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Pages */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-blue-500 rounded"></div>
                <span>Nike Football</span>
              </CardTitle>
              <CardDescription>Sports & Fitness • 2.1M followers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg Engagement</span>
                <span className="text-sm font-medium">8.4%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Posts/Week</span>
                <span className="text-sm font-medium">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Top Content</span>
                <span className="text-sm font-medium text-green-600">Video</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-red-500 rounded"></div>
                <span>Coca-Cola</span>
              </CardTitle>
              <CardDescription>Food & Beverage • 3.8M followers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg Engagement</span>
                <span className="text-sm font-medium">5.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Posts/Week</span>
                <span className="text-sm font-medium">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Top Content</span>
                <span className="text-sm font-medium text-green-600">Image</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-purple-500 rounded"></div>
                <span>Starbucks</span>
              </CardTitle>
              <CardDescription>Food & Beverage • 1.9M followers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Avg Engagement</span>
                <span className="text-sm font-medium">7.1%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Posts/Week</span>
                <span className="text-sm font-medium">15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Top Content</span>
                <span className="text-sm font-medium text-green-600">Story</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Trends */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Trending Topics Across Analyzed Pages</CardTitle>
            <CardDescription>Popular content themes and topics in your competitive landscape</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-secondary/30">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Sustainability & Eco-Friendly Products</p>
                  <p className="text-xs text-muted-foreground">Trending across 8 pages • +24% engagement</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-secondary/30">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Behind-the-Scenes Content</p>
                  <p className="text-xs text-muted-foreground">Trending across 12 pages • +18% engagement</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-3 rounded-lg bg-secondary/30">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">User-Generated Content Campaigns</p>
                  <p className="text-xs text-muted-foreground">Trending across 6 pages • +31% engagement</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
