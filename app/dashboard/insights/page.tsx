import { DashboardLayout } from "@/components/dashboard/layout"
import { ContentRecommendations } from "@/components/ai-insights/content-recommendations"
import { PerformancePredictions } from "@/components/ai-insights/performance-predictions"
import { CrisisAlerts } from "@/components/ai-insights/crisis-alerts"
import { CampaignOptimizer } from "@/components/ai-insights/campaign-optimizer"

export default function InsightsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Insights</h1>
          <p className="text-muted-foreground mt-1">
            Intelligent recommendations and predictions powered by machine learning
          </p>
        </div>

        {/* Crisis Alerts - High Priority */}
        <CrisisAlerts />

        {/* Content Recommendations and Performance Predictions */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ContentRecommendations />
          <PerformancePredictions />
        </div>

        {/* Campaign Optimizer */}
        <CampaignOptimizer />
      </div>
    </DashboardLayout>
  )
}
