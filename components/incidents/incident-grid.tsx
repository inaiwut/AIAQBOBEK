"use client"

import { Clock, User, MapPin, AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const incidents = [
  {
    id: 1,
    title: "Драка между учениками",
    description: "Конфликт между учениками 9Б класса на перемене. Требуется вмешательство администрации и вызов родителей.",
    category: "discipline",
    priority: "critical",
    status: "open",
    reporter: "Петрова М.С.",
    location: "Коридор 2 этаж",
    date: "19 апр, 10:30",
    students: ["Волков А.", "Сидоров К."],
  },
  {
    id: 2,
    title: "Повреждение школьного имущества",
    description: "Разбито окно в кабинете 204. Виновник установлен, ведётся работа с родителями.",
    category: "property",
    priority: "high",
    status: "in-progress",
    reporter: "Иванов А.К.",
    location: "Кабинет 204",
    date: "18 апр, 14:15",
    students: ["Кузнецов Д."],
  },
  {
    id: 3,
    title: "Плохое самочувствие ученика",
    description: "Ученик 7А класса почувствовал себя плохо на уроке. Вызвана медсестра, связались с родителями.",
    category: "health",
    priority: "high",
    status: "resolved",
    reporter: "Козлова Н.П.",
    location: "Кабинет 301",
    date: "18 апр, 11:45",
    students: ["Морозова А."],
  },
  {
    id: 4,
    title: "Нарушение правил безопасности",
    description: "Ученики бегали по лестнице, что привело к падению. Обошлось без травм.",
    category: "safety",
    priority: "medium",
    status: "resolved",
    reporter: "Охрана",
    location: "Лестница 1",
    date: "17 апр, 09:20",
    students: ["Группа учеников 8Б"],
  },
  {
    id: 5,
    title: "Опоздание группы учеников",
    description: "5 учеников 10А класса систематически опаздывают на первый урок. Требуется беседа с классным руководителем.",
    category: "discipline",
    priority: "low",
    status: "open",
    reporter: "Смирнова О.В.",
    location: "Кабинет 102",
    date: "17 апр, 08:35",
    students: ["5 учеников 10А"],
  },
  {
    id: 6,
    title: "Утеря школьного оборудования",
    description: "Пропал планшет из компьютерного класса. Ведётся расследование.",
    category: "property",
    priority: "high",
    status: "in-progress",
    reporter: "Громов Д.С.",
    location: "Кабинет 303",
    date: "16 апр, 15:00",
    students: [],
  },
]

const priorityConfig = {
  critical: { label: "Критический", className: "bg-destructive/20 text-destructive border-destructive/30" },
  high: { label: "Высокий", className: "bg-warning/20 text-warning border-warning/30" },
  medium: { label: "Средний", className: "bg-primary/20 text-primary border-primary/30" },
  low: { label: "Низкий", className: "bg-muted text-muted-foreground border-muted" },
}

const statusConfig = {
  open: { label: "Открыт", icon: AlertCircle, className: "text-warning" },
  "in-progress": { label: "В работе", icon: Loader2, className: "text-primary" },
  resolved: { label: "Решён", icon: CheckCircle, className: "text-success" },
  closed: { label: "Закрыт", icon: CheckCircle, className: "text-muted-foreground" },
}

const categoryLabels = {
  discipline: "Дисциплина",
  safety: "Безопасность",
  health: "Здоровье",
  property: "Имущество",
  other: "Другое",
}

export function IncidentGrid() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {incidents.map((incident) => {
        const priority = priorityConfig[incident.priority as keyof typeof priorityConfig]
        const status = statusConfig[incident.status as keyof typeof statusConfig]
        const StatusIcon = status.icon

        return (
          <div
            key={incident.id}
            className={cn(
              "glass-card rounded-xl p-5 border-l-4 transition-all duration-300 hover:scale-[1.01]",
              incident.priority === "critical" && "border-l-destructive glow-border shadow-[0_0_20px_rgba(239,68,68,0.2)]",
              incident.priority === "high" && "border-l-warning",
              incident.priority === "medium" && "border-l-primary",
              incident.priority === "low" && "border-l-muted-foreground"
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={priority.className}>{priority.label}</Badge>
                  <Badge variant="outline" className="border-glass-border">
                    {categoryLabels[incident.category as keyof typeof categoryLabels]}
                  </Badge>
                </div>
                <h3 className="mt-2 font-semibold text-foreground">{incident.title}</h3>
              </div>
              <div className={cn("flex items-center gap-1.5 text-sm", status.className)}>
                <StatusIcon className={cn("h-4 w-4", incident.status === "in-progress" && "animate-spin")} />
                <span>{status.label}</span>
              </div>
            </div>

            {/* Description */}
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
              {incident.description}
            </p>

            {/* Meta */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {incident.reporter}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {incident.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {incident.date}
              </span>
            </div>

            {/* Students Involved */}
            {incident.students.length > 0 && (
              <div className="mt-3 text-sm">
                <span className="text-muted-foreground">Участники: </span>
                <span className="text-foreground">{incident.students.join(", ")}</span>
              </div>
            )}

            {/* Actions */}
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-glass-border hover:bg-primary/20 hover:text-primary"
              >
                Подробнее
              </Button>
              {incident.status === "open" && (
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/80"
                >
                  Взять в работу
                </Button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
