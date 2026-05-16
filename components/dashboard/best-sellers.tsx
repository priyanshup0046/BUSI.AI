import { Coffee, Croissant, IceCreamCone, Sandwich } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const bestSellers = [
  {
    name: "Cappuccino",
    icon: Coffee,
    sales: 847,
    revenue: "$4,235",
    trend: "+12%",
  },
  {
    name: "Croissant",
    icon: Croissant,
    sales: 624,
    revenue: "$2,184",
    trend: "+8%",
  },
  {
    name: "Iced Latte",
    icon: IceCreamCone,
    sales: 512,
    revenue: "$2,560",
    trend: "+18%",
  },
  {
    name: "Club Sandwich",
    icon: Sandwich,
    sales: 384,
    revenue: "$3,072",
    trend: "+5%",
  },
]

export function BestSellers() {
  return (
    <Card className="border-border bg-card transition-all hover:bg-card/80">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Best Selling Items</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {bestSellers.map((item, index) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-lg border border-border p-3 transition-all hover:bg-muted/50"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <item.icon className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.sales} sold this week</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{item.revenue}</p>
              <p className="text-xs text-emerald-400">{item.trend}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
