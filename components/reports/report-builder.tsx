"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Download, Settings } from "lucide-react"

interface ReportSection {
  id: string
  name: string
  description: string
  enabled: boolean
  required: boolean
}

const reportSections: ReportSection[] = [
  {
    id: "overview",
    name: "Executive Summary",
    description: "High-level metrics and key insights",
    enabled: true,
    required: true,
  },
  {
    id: "engagement",
    name: "Engagement Analytics",
    description: "Likes, comments, shares, and engagement rates",
    enabled: true,
    required: false,
  },
  {
    id: "growth",
    name: "Follower Growth",
    description: "Audience growth trends and demographics",
    enabled: true,
    required: false,
  },
  {
    id: "content",
    name: "Content Performance",
    description: "Top performing posts and content analysis",
    enabled: false,
    required: false,
  },
  {
    id: "sentiment",
    name: "Sentiment Analysis",
    description: "Public sentiment and brand perception",
    enabled: false,
    required: false,
  },
  {
    id: "competitors",
    name: "Competitive Analysis",
    description: "Benchmarking against competitors",
    enabled: false,
    required: false,
  },
  {
    id: "recommendations",
    name: "AI Recommendations",
    description: "Actionable insights and suggestions",
    enabled: true,
    required: false,
  },
]

export function ReportBuilder() {
  const [sections, setSections] = useState(reportSections)
  const [reportName, setReportName] = useState("Monthly Social Media Report")
  const [dateRange, setDateRange] = useState("last-30-days")
  const [format, setFormat] = useState("pdf")
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleSection = (id: string) => {
    setSections(sections.map((section) => (section.id === id ? { ...section, enabled: !section.enabled } : section)))
  }

  const generateReport = async () => {
    setIsGenerating(true)
    // Simulate report generation
    await new Promise((resolve) => setTimeout(resolve, 3000))
    setIsGenerating(false)
  }

  const enabledSections = sections.filter((section) => section.enabled).length

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-primary" />
          <span>Custom Report Builder</span>
        </CardTitle>
        <CardDescription>Create personalized reports with the metrics that matter to you</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Report Configuration */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="report-name">Report Name</Label>
            <Input
              id="report-name"
              value={reportName}
              onChange={(e) => setReportName(e.target.value)}
              placeholder="Enter report name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="date-range">Date Range</Label>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-7-days">Last 7 days</SelectItem>
                <SelectItem value="last-30-days">Last 30 days</SelectItem>
                <SelectItem value="last-90-days">Last 90 days</SelectItem>
                <SelectItem value="last-year">Last year</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Report Sections */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-foreground">Report Sections</h3>
            <Badge variant="outline">{enabledSections} sections selected</Badge>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.id}
                className={`p-4 rounded-lg border transition-colors ${
                  section.enabled ? "bg-primary/5 border-primary/20" : "bg-secondary/20 border-border/50"
                }`}
              >
                <div className="flex items-start space-x-3">
                  <Checkbox
                    checked={section.enabled}
                    onCheckedChange={() => !section.required && toggleSection(section.id)}
                    disabled={section.required}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground">{section.name}</h4>
                      {section.required && (
                        <Badge variant="outline" className="text-xs">
                          Required
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{section.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Export Options</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="format">Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Report</SelectItem>
                  <SelectItem value="csv">CSV Data</SelectItem>
                  <SelectItem value="xlsx">Excel Spreadsheet</SelectItem>
                  <SelectItem value="pptx">PowerPoint Presentation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Delivery</Label>
              <Select defaultValue="download">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="download">Download</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="slack">Slack</SelectItem>
                  <SelectItem value="teams">Microsoft Teams</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Schedule</Label>
              <Select defaultValue="once">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="once">Generate once</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Report will include {enabledSections} sections covering {dateRange.replace("-", " ")}
          </div>
          <Button onClick={generateReport} disabled={isGenerating} className="bg-primary hover:bg-primary/90">
            {isGenerating ? (
              <>
                <Settings className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Generate Report
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
