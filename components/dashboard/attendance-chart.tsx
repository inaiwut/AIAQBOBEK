"use client"

import { TrendingUp } from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { day: "Пн", посещаемость: 95, прогноз: 94 },
  { day: "Вт", посещаемость: 92, прогноз: 93 },
  { day: "Ср", посещаемость: 88, прогноз: 91 },
  { day: "Чт", посещаемость: 94, прогноз: 92 },
  { day: "Пт", посещаемость: 90, прогноз: 90 },
  { day: "Сб", посещаемость: 0, прогноз: 0 },
  { day: "Вс", посещаемость: 0, прогноз: 0 },
]

const chartConfig = {
  посещаемость: {
    label: "Посещаемость",
    color: "var(--primary)",
  },
  прогноз: {
    label: "AI Прогноз",
    color: "var(--accent)",
  },
} satisfies ChartConfig

export function AttendanceChart() {
  return (
    <div className="glass-card glow-border rounded-xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/20">
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Посещаемость</h2>
            <p className="text-sm text-muted-foreground">Статистика за неделю с AI-прогнозом</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Факт</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">Прогноз</span>
          </div>
        </div>
      </div>

      <ChartContainer config={chartConfig} className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fillПосещаемость" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="fillПрогноз" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip
              content={<ChartTooltipContent />}
              cursor={{ stroke: "var(--primary)", strokeOpacity: 0.3 }}
            />
            <Area
              type="monotone"
              dataKey="прогноз"
              stroke="var(--accent)"
              strokeWidth={2}
              fill="url(#fillПрогноз)"
              strokeDasharray="5 5"
            />
            <Area
              type="monotone"
              dataKey="посещаемость"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#fillПосещаемость)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
