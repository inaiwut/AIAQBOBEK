"use client"

import { AlertTriangle, Clock, User } from "lucide-react"
import { cn } from "@/lib/utils"

const incidents = [
  {
    id: 1,
    type: "absence",
    student: "Волков С.",
    class: "9Б",
    description: "Отсутствует 3 дня подряд",
    priority: "high",
  },
  {
    id: 2,
    type: "late",
    student: "Борисова А.",
    class: "9А",
    description: "Систематические опоздания (5 за неделю)",
    priority: "medium",
  },
  {
    id: 3,
    type: "pattern",
    student: "Жуков А.",
    class: "10Б",
    description: "Пропускает только первые уроки",
    priority: "low",
  },
]

const priorityStyles = {
  high: {
    bg: "bg-destructive/20",
    border: "border-destructive/30",
    icon: "text-destructive",
  },
  medium: {
    bg: "bg-warning/20",
    border: "border-warning/30",
    icon: "text-warning",
  },
  low: {
    bg: "bg-primary/20",
    border: "border-primary/30",
    icon: "text-primary",
  },
}

export function AttendanceIncidents() {
  return (
    <div className="glass-card glow-border rounded-xl p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/20">
          <AlertTriangle className="h-4 w-4 text-destructive" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Проблемы</h3>
          <p className="text-xs text-muted-foreground">Требуют внимания</p>
        </div>
      </div>

      <div className="space-y-3">
        {incidents.map((incident) => {
          const style = priorityStyles[incident.priority as keyof typeof priorityStyles]
          return (
            <div
              key={incident.id}
              className={cn(
                "rounded-lg border p-3 transition-all hover:scale-[1.01]",
                style.bg,
                style.border
              )}
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className={cn("mt-0.5 h-4 w-4 flex-shrink-0", style.icon)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{incident.student}</span>
                    <span className="text-xs text-muted-foreground">{incident.class}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{incident.description}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
