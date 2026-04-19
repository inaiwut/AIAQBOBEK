"use client"

import { Users, UserX, AlertTriangle, CheckCircle, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

const kpiData = [
  {
    title: "Всего учеников",
    value: "1,247",
    change: "+12",
    changeLabel: "с прошлой недели",
    trend: "up",
    icon: Users,
    color: "primary",
  },
  {
    title: "Отсутствуют",
    value: "43",
    change: "-8",
    changeLabel: "меньше вчера",
    trend: "down",
    icon: UserX,
    color: "warning",
  },
  {
    title: "Инциденты",
    value: "7",
    change: "+2",
    changeLabel: "за сегодня",
    trend: "up",
    icon: AlertTriangle,
    color: "destructive",
  },
  {
    title: "Задачи",
    value: "15",
    change: "5",
    changeLabel: "выполнено сегодня",
    trend: "neutral",
    icon: CheckCircle,
    color: "success",
  },
]

const colorStyles = {
  primary: {
    bg: "bg-primary/20",
    text: "text-primary",
    glow: "shadow-[0_0_30px_rgba(139,92,246,0.3)]",
  },
  warning: {
    bg: "bg-warning/20",
    text: "text-warning",
    glow: "shadow-[0_0_30px_rgba(234,179,8,0.3)]",
  },
  destructive: {
    bg: "bg-destructive/20",
    text: "text-destructive",
    glow: "shadow-[0_0_30px_rgba(239,68,68,0.3)]",
  },
  success: {
    bg: "bg-success/20",
    text: "text-success",
    glow: "shadow-[0_0_30px_rgba(34,197,94,0.3)]",
  },
}

export function KPICards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((kpi) => {
        const style = colorStyles[kpi.color as keyof typeof colorStyles]
        return (
          <div
            key={kpi.title}
            className={cn(
              "glass-card glow-border rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]",
              style.glow
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                <p className={cn("mt-2 text-3xl font-bold", style.text)}>{kpi.value}</p>
              </div>
              <div className={cn("rounded-lg p-2.5", style.bg)}>
                <kpi.icon className={cn("h-5 w-5", style.text)} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {kpi.trend === "up" && (
                <TrendingUp className={cn("h-4 w-4", kpi.color === "destructive" ? "text-destructive" : "text-success")} />
              )}
              {kpi.trend === "down" && <TrendingDown className="h-4 w-4 text-success" />}
              <span className="text-sm text-muted-foreground">
                <span className={cn("font-medium", style.text)}>{kpi.change}</span> {kpi.changeLabel}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
