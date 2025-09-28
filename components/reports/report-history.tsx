"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { History, Download, Share, Trash2, FileText } from "lucide-react"

interface ReportHistoryItem {
  id: string
  name: string
  type: string
  generated_at: string
  file_size: string
  format: string
  status: "completed" | "generating" | "failed"
  download_count: number
}

const reportHistory: ReportHistoryItem[] = [
  {
    id: "1",
    name: "Monthly Analytics Report - February 2025",
    type: "Detailed Analytics",
    generated_at: "2 hours ago",
    file_size: "2.4 MB",
    format: "PDF",
    status: "completed",
    download_count: 3,
  },
  {
    id: "2",
    name: "Executive Summary - Q1 2025",
    type: "Executive Summary",
    generated_at: "1 day ago",
    file_size: "1.1 MB",
    format: "PDF",
    status: "completed",
    download_count: 7,
  },
  {
    id: "3",
    name: "Campaign Performance - Valentine's Day",
    type: "Campaign Performance",
    generated_at: "3 days ago",
    file_size: "3.2 MB",
    format: "XLSX",
    status: "completed",
    download_count: 2,
  },
  {
    id: "4",
    name: "Competitive Analysis - January 2025",
    type: "Competitive Analysis",
    generated_at: "1 week ago",
    file_size: "4.1 MB",
    format: "PDF",
    status: "completed",
    download_count: 5,
  },
  {
    id: "5",
    name: "Weekly Report - Week 7",
    type: "Executive Summary",
    generated_at: "Currently generating...",
    file_size: "-",
    format: "PDF",
    status: "generating",
    download_count: 0,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800 border-green-200"
    case "generating":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "failed":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function ReportHistory() {
  const downloadReport = (reportId: string) => {
    console.log(`Downloading report: ${reportId}`)
  }

  const shareReport = (reportId: string) => {
    console.log(`Sharing report: ${reportId}`)
  }

  const deleteReport = (reportId: string) => {
    console.log(`Deleting report: ${reportId}`)
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <History className="h-5 w-5 text-primary" />
          <span>Report History</span>
        </CardTitle>
        <CardDescription>Access and manage your previously generated reports</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {reportHistory.map((report) => (
          <div key={report.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{report.name}</h4>
                  <p className="text-sm text-muted-foreground">{report.type}</p>
                </div>
              </div>
              <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-3 text-sm">
              <div>
                <div className="text-muted-foreground">Generated</div>
                <div className="font-medium text-foreground">{report.generated_at}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Format</div>
                <div className="font-medium text-foreground">{report.format}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Size</div>
                <div className="font-medium text-foreground">{report.file_size}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Downloads</div>
                <div className="font-medium text-foreground">{report.download_count}</div>
              </div>
            </div>

            {report.status === "completed" && (
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => downloadReport(report.id)}>
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
                <Button variant="outline" size="sm" onClick={() => shareReport(report.id)}>
                  <Share className="w-4 h-4 mr-1" />
                  Share
                </Button>
                <Button variant="outline" size="sm" onClick={() => deleteReport(report.id)}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            )}

            {report.status === "generating" && (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-muted-foreground">Generating report...</span>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
