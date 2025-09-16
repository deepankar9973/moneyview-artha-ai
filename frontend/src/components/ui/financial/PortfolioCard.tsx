"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface Metric {
  label: string
  value: string
}

interface PortfolioCardProps {
  title: string
  metrics: Metric[]
}

export function PortfolioCard({ title, metrics }: PortfolioCardProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {metrics.map((metric, i) => (
          <div key={i} className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="text-2xl font-bold">{metric.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}