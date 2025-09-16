"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { PieLabelRenderProps } from 'recharts'

interface AllocationChartProps {
  title: string
  labels: string[]
  values: number[]
}

export function AllocationChart({ title, labels, values }: AllocationChartProps) {
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28']
  
  const data = labels.map((label, i) => ({
    name: label,
    value: values[i]
  }))

  const renderCustomLabel = (props: PieLabelRenderProps) => {
    const { name, percent } = props
    if (!percent) return null
    return `${name} (${(percent * 100).toFixed(0)}%)`
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]}
                    className="hover:opacity-80 transition-opacity"
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}