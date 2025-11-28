"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select"

const salesData = [
  { month: "Jan", currentYear: 350, lastYear: 300 },
  { month: "Feb", currentYear: 100, lastYear: 150 },
  { month: "Mar", currentYear: 150, lastYear: 200 },
  { month: "Apr", currentYear: 120, lastYear: 180 },
  { month: "May", currentYear: 400, lastYear: 350 },
  { month: "Jun", currentYear: 50, lastYear: 80 },
  { month: "Jul", currentYear: 310, lastYear: 280 },
  { month: "Aug", currentYear: 200, lastYear: 190 },
  { month: "Sep", currentYear: 300, lastYear: 250 },
  { month: "Oct", currentYear: 320, lastYear: 310 },
  { month: "Nov", currentYear: 480, lastYear: 450 },
  { month: "Dec", currentYear: 250, lastYear: 220 },
]

const chartConfig = {
  currentYear: {
    label: "Current Year",
    color: "#2563eb",
  },
  lastYear: {
    label: "Last Year",
    color: "#60a5fa",
  },
} satisfies ChartConfig

export function SalesOverview() {
  return (
    <Card>
      <CardHeader>
        <Select>
          <SelectTrigger className="dark:bg-background dark:hover:bg-background/80">
            <SelectValue placeholder="Per Hour" />
          </SelectTrigger>
        </Select>
      </CardHeader>
      <CardContent>
        <CardTitle>Sales Overview</CardTitle>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <LineChart data={salesData} accessibilityLayer>
            <CartesianGrid />
            <XAxis dataKey="month" tickLine={false} />
            <YAxis tickCount={6} tickLine={false} axisLine={false} />
            <Line dataKey="currentYear" fill="var(--color-currentYear)" />
            <Line dataKey="lastYear" fill="var(--color-lastYear)" />
            <ChartLegend content={<ChartLegendContent />} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
