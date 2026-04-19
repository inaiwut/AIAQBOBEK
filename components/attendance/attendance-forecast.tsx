"use client"

import { Sparkles, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const forecastData = [
  { class: "9А", current: 92, predicted: 94, trend: "up" },
  { class: "9Б", current: 78, predicted: 72, trend: "down" },
  { class: "10А", current: 95, predicted: 96, trend: "up" },
  { class: "10Б", current: 88, predicted: 88, trend: "stable" },
  { class: "11А", current: 97, predicted: 98, trend: "up" },
  { class: "11Б", current: 91, predicted: 89, trend: "down" },
]

export function AttendanceForecast() {
  return (
    <div className="glass-card glow-border rounded-xl p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
          <Sparkles className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">AI Прогноз</h3>
          <p className="text-xs text-muted-foreground">На следующую неделю</p>
        </div>
      </div>

      <div className="space-y-3">
        {forecastData.map((item) => (
          <div
            key={item.class}
            className="flex items-center justify-between rounded-lg border border-glass-border bg-secondary/20 p-3"
          >
            <div className="flex items-center gap-3">
              <span className="font-medium text-foreground">{item.class}</span>
              <span className="text-sm text-muted-foreground">{item.current}%</span>
            </div>
            <div className="flex items-center gap-2">
              {item.trend === "up" && (
                <TrendingUp className="h-4 w-4 text-success" />
              )}
              {item.trend === "down" && (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
              {item.trend === "stable" && (
                <Minus className="h-4 w-4 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "font-semibold",
                  item.trend === "up" && "text-success",
                  item.trend === "down" && "text-destructive",
                  item.trend === "stable" && "text-muted-foreground"
                )}
              >
                {item.predicted}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-warning/30 bg-warning/10 p-3">
        <p className="text-sm text-warning">
          <span className="font-medium">Внимание:</span> AI прогнозирует снижение посещаемости в 9Б классе
        </p>
      </div>
    </div>
  )
}
