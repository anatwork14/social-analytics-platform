"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Calendar, Clock, Mail, Settings, Pause, Play } from "lucide-react"

interface ScheduledReport {
  id: string
  name: string
  template: string
  frequency: string
  next_run: string
  recipients: string[]
  format: string
  active: boolean
  last_sent: string
}

const scheduledReports: ScheduledReport[] = [
  {
    id: "1",
    name: "Weekly Executive Summary",
    template: "Executive Summary",
    frequency: "Weekly (Mondays)",
    next_run: "March 3, 2025 at 9:00 AM",
    recipients: ["ceo@company.com", "marketing@company.com"],
    format: "PDF",
    active: true,
    last_sent: "February 24, 2025",
  },
  {
    id: "2",
    name: "Monthly Detailed Report",
    template: "Detailed Analytics",
    frequency: "Monthly (1st of month)",
    next_run: "April 1, 2025 at 8:00 AM",
    recipients: ["team@company.com"],
    format: "PDF + CSV",
    active: true,
    last_sent: "February 1, 2025",
  },
  {
    id: "3",
    name: "Quarterly Competitive Analysis",
    template: "Competitive Analysis",
    frequency: "Quarterly",
    next_run: "April 1, 2025 at 10:00 AM",
    recipients: ["strategy@company.com", "ceo@company.com"],
    format: "PDF",
    active: false,
    last_sent: "January 1, 2025",
  },
]

export function ScheduledReports() {
  const toggleSchedule = (reportId: string) => {
    console.log(`Toggling schedule for report: ${reportId}`)
  }

  const editSchedule = (reportId: string) => {
    console.log(`Editing schedule for report: ${reportId}`)
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-primary" />
          <span>Scheduled Reports</span>
        </CardTitle>
        <CardDescription>Automate report generation and delivery to your team</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {scheduledReports.map((report) => (
          <div key={report.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{report.name}</h4>
                  <Badge variant="outline" className="text-xs">
                    {report.template}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{report.frequency}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={report.active ? "bg-green-100 text-green-800 border-green-200" : ""}>
                  {report.active ? (
                    <>
                      <Play className="w-3 h-3 mr-1" />
                      Active
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3 mr-1" />
                      Paused
                    </>
                  )}
                </Badge>
                <Switch checked={report.active} onCheckedChange={() => toggleSchedule(report.id)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
              <div>
                <div className="flex items-center space-x-1 text-muted-foreground mb-1">
                  <Clock className="w-4 h-4" />
                  <span>Next Run</span>
                </div>
                <div className="font-medium text-foreground">{report.next_run}</div>
              </div>
              <div>
                <div className="flex items-center space-x-1 text-muted-foreground mb-1">
                  <Mail className="w-4 h-4" />
                  <span>Recipients</span>
                </div>
                <div className="font-medium text-foreground">{report.recipients.length} recipients</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {report.recipients.map((recipient) => (
                <Badge key={recipient} variant="outline" className="text-xs">
                  {recipient}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Last sent: {report.last_sent} • Format: {report.format}
              </div>
              <Button variant="outline" size="sm" onClick={() => editSchedule(report.id)}>
                <Settings className="w-4 h-4 mr-1" />
                Edit
              </Button>
            </div>
          </div>
        ))}

        <div className="pt-4 border-t border-border">
          <Button className="w-full bg-primary hover:bg-primary/90">
            <Calendar className="w-4 h-4 mr-2" />
            Create New Scheduled Report
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
