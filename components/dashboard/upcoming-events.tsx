"use client"

import { Calendar, Clock, MapPin, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const events = [
  {
    id: 1,
    title: "Педагогический совет",
    date: "Сегодня",
    time: "15:00",
    location: "Актовый зал",
    attendees: 45,
    color: "primary",
  },
  {
    id: 2,
    title: "Родительское собрание 9А",
    date: "Завтра",
    time: "18:00",
    location: "Кабинет 205",
    attendees: 28,
    color: "accent",
  },
  {
    id: 3,
    title: "Олимпиада по математике",
    date: "23 апреля",
    time: "09:00",
    location: "Кабинеты 301-305",
    attendees: 120,
    color: "success",
  },
  {
    id: 4,
    title: "День открытых дверей",
    date: "25 апреля",
    time: "10:00",
    location: "Вся школа",
    attendees: 200,
    color: "warning",
  },
]

const colorStyles = {
  primary: "bg-primary/20 text-primary border-primary/30",
  accent: "bg-accent/20 text-accent border-accent/30",
  success: "bg-success/20 text-success border-success/30",
  warning: "bg-warning/20 text-warning border-warning/30",
}

export function UpcomingEvents() {
  return (
    <div className="glass-card glow-border rounded-xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Предстоящие события</h2>
            <p className="text-sm text-muted-foreground">Ближайшие мероприятия</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-start gap-4 rounded-lg border border-glass-border bg-secondary/20 p-4 transition-all duration-200 hover:border-primary/30"
          >
            <div
              className={cn(
                "flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center rounded-lg border",
                colorStyles[event.color as keyof typeof colorStyles]
              )}
            >
              <span className="text-xs font-medium">{event.date.split(" ")[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground">{event.title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {event.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {event.location}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {event.attendees}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
