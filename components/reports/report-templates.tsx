"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, Clock } from "lucide-react"

interface ReportTemplate {
  id: string
  name: string
  description: string
  type: "executive" | "detailed" | "competitive" | "campaign"
  sections: string[]
  estimated_time: string
  popular: boolean
}

const templates: ReportTemplate[] = [
  {
    id: "executive-summary",
    name: "Executive Summary",
    description: "High-level overview perfect for stakeholders and management",
    type: "executive",
    sections: ["Key Metrics", "Growth Trends", "Top Insights", "Recommendations"],
    estimated_time: "2 min",
    popular: true,
  },
  {
    id: "detailed-analytics",
    name: "Detailed Analytics Report",
    description: "Comprehensive analysis with all metrics and deep insights",
    type: "detailed",
    sections: ["All Metrics", "Platform Breakdown", "Content Analysis", "Audience Demographics", "Trends"],
    estimated_time: "5 min",
    popular: true,
  },
  {
    id: "competitive-analysis",
    name: "Competitive Analysis",
    description: "Compare your performance against competitors in your industry",
    type: "competitive",
    sections: ["Competitor Comparison", "Market Share", "Engagement Benchmarks", "Content Gaps"],
    estimated_time: "4 min",
    popular: false,
  },
  {
    id: "campaign-performance",
    name: "Campaign Performance",
    description: "Focused analysis of specific campaigns and their ROI",
    type: "campaign",
    sections: ["Campaign Metrics", "ROI Analysis", "Audience Response", "Optimization Suggestions"],
    estimated_time: "3 min",
    popular: true,
  },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "executive":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "detailed":
      return "bg-green-100 text-green-800 border-green-200"
    case "competitive":
      return "bg-purple-100 text-purple-800 border-purple-200"
    case "campaign":
      return "bg-orange-100 text-orange-800 border-orange-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function ReportTemplates() {
  const generateFromTemplate = (templateId: string) => {
    console.log(`Generating report from template: ${templateId}`)
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-primary" />
          <span>Quick Report Templates</span>
        </CardTitle>
        <CardDescription>Pre-built report templates for common use cases</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {templates.map((template) => (
          <div key={template.id} className="p-4 rounded-lg bg-secondary/20 border border-border/50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{template.name}</h4>
                  {template.popular && (
                    <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">Popular</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>
              <Badge className={getTypeColor(template.type)} variant="outline">
                {template.type}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-1 mb-3">
              {template.sections.map((section) => (
                <Badge key={section} variant="outline" className="text-xs">
                  {section}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{template.estimated_time}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>{template.sections.length} sections</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button size="sm" onClick={() => generateFromTemplate(template.id)}>
                  <Download className="w-4 h-4 mr-1" />
                  Generate
                </Button>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
