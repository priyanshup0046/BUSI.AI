import { Lightbulb, TrendingUp, AlertTriangle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const insights = [
  {
    icon: TrendingUp,
    title: "Sales Surge Detected",
    description: "Cold coffee sales increased 18% this week compared to last week.",
    type: "success" as const,
  },
  {
    icon: AlertTriangle,
    title: "Low Inventory Alert",
    description: "Inventory for milk may run out in 3 days based on current consumption.",
    type: "warning" as const,
  },
  {
    icon: Clock,
    title: "Peak Hours Identified",
    description: "Weekend traffic is highest between 5 PM and 8 PM. Consider staffing up.",
    type: "info" as const,
  },
  {
    icon: Lightbulb,
    title: "Menu Optimization",
    description: "Consider bundling croissants with coffee - 67% buy them together.",
    type: "info" as const,
  },
]

const typeStyles = {
  success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  info: "bg-blue-500/10 text-blue-400 border-blue-500/20",
}

export function AiInsights() {
  return (
    <Card className="border-border bg-card transition-all hover:bg-card/80">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent">
            <Lightbulb className="h-3.5 w-3.5 text-accent-foreground" />
          </div>
          AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 rounded-lg border p-3 transition-all hover:shadow-sm ${typeStyles[insight.type]}`}
          >
            <div className="mt-0.5">
              <insight.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">{insight.title}</p>
              <p className="mt-0.5 text-xs opacity-80">{insight.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
