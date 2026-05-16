"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const healthScore = 87

const recommendations = [
  "Increase weekend staffing by 1 person during peak hours (5-8 PM)",
  "Renegotiate milk supplier contract - prices increased 8% this quarter",
  "Consider loyalty program to boost customer retention",
]

export function BusinessHealth() {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-500"
    if (score >= 60) return "text-amber-500"
    return "text-red-500"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Needs Attention"
  }

  return (
    <Card className="border-border bg-card transition-all hover:bg-card/80">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Business Health Score</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <svg className="h-32 w-32 -rotate-90 transform">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(healthScore / 100) * 352} 352`}
                strokeLinecap="round"
                className={getScoreColor(healthScore)}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className={`text-3xl font-bold ${getScoreColor(healthScore)}`}>
                {healthScore}
              </span>
              <span className="text-xs text-muted-foreground">{getScoreLabel(healthScore)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-sm font-medium">AI Recommendations</p>
          <ul className="space-y-2">
            {recommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/50" />
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
