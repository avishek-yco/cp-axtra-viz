import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import type { Metric } from "@/types"

export function MetricCard({ metric }: { metric: Metric }) {
  return (
    <Card className="flex-1 bg-linear-to-bl from-[#222A56] to-90% from-60% to-[#066AE5] py-6">
      <CardContent className="gap-0">
        <CardDescription className="text-xs font-medium">
          {metric.label}
        </CardDescription>
        <CardTitle className="text-lg leading-none font-bold">
          {metric.value.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
            currencySign: "standard",
            currencyDisplay: "symbol",
          })}
        </CardTitle>
        <CardDescription
          className={`font-bold ${metric.diff > 0 ? "text-green-500" : "text-red-500"}`}
        >
          {metric.diff > 0 ? "+" : ""}
          {metric.diff} %
        </CardDescription>
      </CardContent>
    </Card>
  )
}
