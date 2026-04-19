"use client"

import { AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Всего инцидентов",
    value: 24,
    icon: AlertTriangle,
    color: "primary",
  },
  {
    title: "Открытые",
    value: 7,
    icon: Clock,
    color: "warning",
  },
  {
    title: "Решённые",
    value: 15,
    icon: CheckCircle,
    color: "success",
  },
  {
    title: "Критические",
    value: 2,
    icon: XCircle,
    color: "destructive",
  },
]

const colorStyles = {
  primary: "bg-primary/20 text-primary",
  warning: "bg-warning/20 text-warning",
  success: "bg-success/20 text-success",
  destructive: "bg-destructive/20 text-destructive",
}

export function IncidentStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const style = colorStyles[stat.color as keyof typeof colorStyles]
        return (
          <div
            key={stat.title}
            className="glass-card glow-border rounded-xl p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className={cn("mt-1 text-3xl font-bold", style.split(" ")[1])}>
                  {stat.value}
                </p>
              </div>
              <div className={cn("rounded-lg p-3", style)}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
