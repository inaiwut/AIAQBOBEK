"use client"

import { AlertTriangle, Clock, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const conflicts = [
  {
    id: 1,
    room: "301",
    time: "10:00 - 10:45",
    date: "Завтра",
    lessons: [
      { subject: "Математика", class: "9А", teacher: "Козлова Н.П." },
      { subject: "Физика", class: "10Б", teacher: "Николаев В.И." },
    ],
  },
  {
    id: 2,
    room: "Спортзал",
    time: "11:00 - 11:45",
    date: "Завтра",
    lessons: [
      { subject: "Физкультура", class: "8А", teacher: "Морозов И.К." },
      { subject: "Физкультура", class: "8Б", teacher: "Волкова Т.М." },
    ],
  },
]

export function ScheduleConflicts() {
  if (conflicts.length === 0) return null

  return (
    <div className="rounded-xl border-2 border-destructive/50 bg-destructive/10 p-4">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-destructive/20">
          <AlertTriangle className="h-5 w-5 text-destructive" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground">
            Обнаружены конфликты в расписании ({conflicts.length})
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            AI обнаружил двойное бронирование кабинетов. Требуется разрешение.
          </p>

          <div className="mt-4 space-y-3">
            {conflicts.map((conflict) => (
              <div
                key={conflict.id}
                className="rounded-lg border border-destructive/30 bg-background/50 p-3"
              >
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <span className="flex items-center gap-1.5 font-medium text-foreground">
                    <MapPin className="h-4 w-4 text-destructive" />
                    Кабинет {conflict.room}
                  </span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {conflict.time} ({conflict.date})
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span className="text-destructive">{conflict.lessons[0].subject} ({conflict.lessons[0].class})</span>
                  <span className="text-muted-foreground">vs</span>
                  <span className="text-destructive">{conflict.lessons[1].subject} ({conflict.lessons[1].class})</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-3">
            <Button className="bg-destructive hover:bg-destructive/80">
              Разрешить конфликты
            </Button>
            <Button variant="outline" className="border-glass-border">
              Игнорировать
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
