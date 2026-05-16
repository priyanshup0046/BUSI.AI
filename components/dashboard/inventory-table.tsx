import { AlertCircle, CheckCircle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const inventory = [
  {
    product: "Coffee Beans (Arabica)",
    stock: 45,
    maxStock: 100,
    status: "normal" as const,
    supplier: "Green Mountain",
    restockDate: "May 20",
  },
  {
    product: "Whole Milk",
    stock: 12,
    maxStock: 50,
    status: "low" as const,
    supplier: "Local Dairy Co.",
    restockDate: "May 18",
  },
  {
    product: "Oat Milk",
    stock: 28,
    maxStock: 40,
    status: "normal" as const,
    supplier: "Oatly Supply",
    restockDate: "May 22",
  },
  {
    product: "Croissants",
    stock: 8,
    maxStock: 30,
    status: "critical" as const,
    supplier: "French Bakery",
    restockDate: "Today",
  },
  {
    product: "Sugar Packets",
    stock: 850,
    maxStock: 1000,
    status: "normal" as const,
    supplier: "Sweet Supply",
    restockDate: "May 25",
  },
]

const statusConfig = {
  normal: {
    label: "In Stock",
    icon: CheckCircle,
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  low: {
    label: "Low Stock",
    icon: Clock,
    className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  critical: {
    label: "Critical",
    icon: AlertCircle,
    className: "bg-red-500/10 text-red-400 border-red-500/20",
  },
}

export function InventoryTable() {
  return (
    <Card className="border-border bg-card transition-all hover:bg-card/80">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Inventory Status</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs font-medium">Product</TableHead>
              <TableHead className="text-xs font-medium">Stock</TableHead>
              <TableHead className="text-xs font-medium">Status</TableHead>
              <TableHead className="hidden text-xs font-medium md:table-cell">Supplier</TableHead>
              <TableHead className="text-right text-xs font-medium">Restock</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => {
              const status = statusConfig[item.status]
              const percentage = Math.round((item.stock / item.maxStock) * 100)
              
              return (
                <TableRow key={item.product} className="group">
                  <TableCell className="py-3 font-medium">{item.product}</TableCell>
                  <TableCell className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full transition-all ${
                            item.status === "critical"
                              ? "bg-red-500"
                              : item.status === "low"
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{item.stock}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-3">
                    <Badge variant="outline" className={`text-xs ${status.className}`}>
                      <status.icon className="mr-1 h-3 w-3" />
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden py-3 text-muted-foreground md:table-cell">
                    {item.supplier}
                  </TableCell>
                  <TableCell className="py-3 text-right text-sm">{item.restockDate}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
