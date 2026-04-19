"use client"

import { Sparkles, AlertCircle, Clock, Users, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Высокий процент отсутствий в 9Б классе",
    description: "AI обнаружил аномальное количество отсутствий (35%) в 9Б классе за последние 3 дня",
    time: "5 мин назад",
    icon: TrendingDown,
  },
  {
    id: 2,
    type: "warning",
    title: "Конфликт в расписании",
    description: "Кабинет 301 забронирован дважды на завтра в 10:00 - Математика и Физика",
    time: "15 мин назад",
    icon: Clock,
  },
  {
    id: 3,
    type: "info",
    title: "Рекомендация по замене учителя",
    description: "Учитель Иванова М.А. на больничном. AI предлагает замену: Петрова Н.С.",
    time: "1 час назад",
    icon: Users,
  },
  {
    id: 4,
    type: "warning",
    title: "Превышение нагрузки",
    description: "3 учителя работают более 40 часов на этой неделе. Рекомендуется перераспределение",
    time: "2 часа назад",
    icon: AlertCircle,
  },
]

const typeStyles = {
  critical: {
    border: "border-l-destructive",
    bg: "bg-destructive/10",
    icon: "text-destructive",
  },
  warning: {
    border: "border-l-warning",
    bg: "bg-warning/10",
    icon: "text-warning",
  },
  info: {
    border: "border-l-primary",
    bg: "bg-primary/10",
    icon: "text-primary",
  },
}

export function AIAlerts() {
  return (
    <div className="glass-card glow-border rounded-xl p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">AI Уведомления</h2>
          <p className="text-sm text-muted-foreground">Автоматический анализ ситуации</p>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const style = typeStyles[alert.type as keyof typeof typeStyles]
          return (
            <div
              key={alert.id}
              className={cn(
                "rounded-lg border-l-4 p-4 transition-all duration-200 hover:translate-x-1",
                style.border,
                style.bg
              )}
            >
              <div className="flex items-start gap-3">
                <alert.icon className={cn("mt-0.5 h-5 w-5 flex-shrink-0", style.icon)} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{alert.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {alert.description}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
