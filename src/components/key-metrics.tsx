import { MetricCard } from "@/components/metric-card"
import type { Metric } from "@/types"

export function KeyMetrics() {
  const metrics: Metric[] = [
    { label: "Current Sales", value: 6000, diff: 6 },
    { label: "Sales / Hour", value: 300, diff: -5 },
    { label: "Total Sales", value: 6000, diff: 55 },
    { label: "Last Year Sales", value: 6000, diff: -15 },
    { label: "Budget", value: 6000, diff: 10 },
  ]
  return (
    <section className="flex gap-2">
      <div className="basis-[55%] grid grid-cols-3 gap-2">
        {metrics.slice(0, 3).map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
      <div className="basis-[45%] grid grid-cols-2 gap-2">
        {metrics.slice(3).map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </section>
  )
}
