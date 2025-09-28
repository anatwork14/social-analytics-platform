import { DashboardLayout } from "@/components/dashboard/layout"
import { EngagementWidget } from "@/components/analytics/engagement-widget"
import { FollowerGrowthWidget } from "@/components/analytics/follower-growth-widget"
import { ContentPerformanceWidget } from "@/components/analytics/content-performance-widget"
import { SentimentWidget } from "@/components/analytics/sentiment-widget"
import { HashtagPerformanceWidget } from "@/components/analytics/hashtag-performance-widget"
import { FollowerGrowthChart } from "@/components/charts/follower-growth-chart"
import { EngagementComparisonChart } from "@/components/charts/engagement-comparison-chart"
import { AudienceDemographicsChart } from "@/components/charts/audience-demographics-chart"
import { PostingTimeHeatmap } from "@/components/charts/posting-time-heatmap"
import { ReachImpressionsChart } from "@/components/charts/reach-impressions-chart"

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Detailed performance metrics and insights across all platforms</p>
        </div>

        {/* Key Metrics Widgets */}
        <div className="grid gap-6 md:grid-cols-2">
          <EngagementWidget />
          <FollowerGrowthWidget />
        </div>

        {/* Growth and Engagement Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <FollowerGrowthChart />
          <EngagementComparisonChart />
        </div>

        {/* Reach and Performance */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ReachImpressionsChart />
          </div>
          <SentimentWidget />
        </div>

        {/* Content and Hashtag Performance */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContentPerformanceWidget />
          </div>
          <HashtagPerformanceWidget />
        </div>

        {/* Audience Demographics */}
        <AudienceDemographicsChart />

        {/* Posting Optimization */}
        <PostingTimeHeatmap />
      </div>
    </DashboardLayout>
  )
}
