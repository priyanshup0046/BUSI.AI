import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package, Percent } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const kpis = [
  {
    title: "Total Revenue",
    value: "$48,352",
    change: "+12.5%",
    trend: "up" as const,
    icon: DollarSign,
    description: "vs last month",
  },
  {
    title: "Net Profit",
    value: "$12,847",
    change: "+8.2%",
    trend: "up" as const,
    icon: Percent,
    description: "vs last month",
  },
  {
    title: "Orders Today",
    value: "284",
    change: "-3.1%",
    trend: "down" as const,
    icon: ShoppingCart,
    description: "vs yesterday",
  },
  {
    title: "Inventory Status",
    value: "92%",
    change: "+2.4%",
    trend: "up" as const,
    icon: Package,
    description: "stock level",
  },
]

export function KpiCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.title} className="border-border bg-card transition-all hover:bg-card/80">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <kpi.icon className="h-5 w-5 text-foreground" />
              </div>
              <div
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  kpi.trend === "up"
                    ? "bg-emerald-500/10 text-emerald-600"
                    : "bg-red-500/10 text-red-600"
                }`}
              >
                {kpi.trend === "up" ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {kpi.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{kpi.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{kpi.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
