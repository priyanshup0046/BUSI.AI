import { TopNavbar } from "@/components/dashboard/top-navbar"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts"
import { AiInsights } from "@/components/dashboard/ai-insights"
import { InventoryTable } from "@/components/dashboard/inventory-table"
import { BusinessHealth } from "@/components/dashboard/business-health"
import { BestSellers } from "@/components/dashboard/best-sellers"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopNavbar />
      
      <div className="flex-1 space-y-6 p-4 md:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back! {"Here's"} what{"'"}s happening with your cafe today.
          </p>
        </div>

        <KpiCards />

        <AnalyticsCharts />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <InventoryTable />
          </div>
          <AiInsights />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BestSellers />
          </div>
          <BusinessHealth />
        </div>
      </div>
    </div>
  )
}
