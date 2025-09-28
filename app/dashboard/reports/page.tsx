import { DashboardLayout } from "@/components/dashboard/layout"
import { ReportBuilder } from "@/components/reports/report-builder"
import { ReportTemplates } from "@/components/reports/report-templates"
import { ReportHistory } from "@/components/reports/report-history"
import { ScheduledReports } from "@/components/reports/scheduled-reports"

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Export</h1>
          <p className="text-muted-foreground mt-1">
            Generate, customize, and automate comprehensive social media reports
          </p>
        </div>

        {/* Quick Templates */}
        <ReportTemplates />

        {/* Custom Report Builder */}
        <ReportBuilder />

        {/* Scheduled Reports and History */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ScheduledReports />
          <ReportHistory />
        </div>
      </div>
    </DashboardLayout>
  )
}
