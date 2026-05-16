"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, XAxis, YAxis, ResponsiveContainer, Bar, BarChart, CartesianGrid } from "recharts"

const salesData = [
  { day: "Mon", sales: 4200, profit: 1200 },
  { day: "Tue", sales: 3800, profit: 980 },
  { day: "Wed", sales: 5100, profit: 1450 },
  { day: "Thu", sales: 4600, profit: 1320 },
  { day: "Fri", sales: 6200, profit: 1890 },
  { day: "Sat", sales: 7800, profit: 2340 },
  { day: "Sun", sales: 5400, profit: 1620 },
]

const revenueData = [
  { month: "Jan", revenue: 32000 },
  { month: "Feb", revenue: 35000 },
  { month: "Mar", revenue: 38000 },
  { month: "Apr", revenue: 41000 },
  { month: "May", revenue: 44000 },
  { month: "Jun", revenue: 48352 },
]

const chartConfig = {
  sales: {
    label: "Sales",
    color: "#22D3EE", // cyan-400, bright and visible on dark backgrounds
  },
  profit: {
    label: "Profit",
    color: "#F59E42", // orange-400, bright and visible
  },
  revenue: {
    label: "Revenue",
    color: "#8B5CF6", // violet-500, clearly visible on black background
  },
}

export function AnalyticsCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="border-border bg-card transition-all hover:bg-card/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Weekly Sales & Profit</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="day" 
                tickLine={false} 
                axisLine={false}
                fontSize={12}
                tickMargin={8}
              />
              <YAxis 
                tickLine={false} 
                axisLine={false}
                fontSize={12}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar 
                dataKey="sales" 
                fill="#0891b2" // Changed to cyan-600 for better contrast
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
              <Bar 
                dataKey="profit" 
                fill="#f59e42" // Kept orange-400 for strong visibility
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>


    </div>
  )
}
