"use client"

import { UserX, Calendar, Clock, AlertCircle } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const absences = [
  {
    id: 1,
    name: "Иванова Мария Александровна",
    initials: "ИМ",
    subject: "Математика",
    reason: "Больничный",
    period: "19-23 апреля",
    lessonsToday: 4,
    status: "confirmed",
  },
  {
    id: 2,
    name: "Петров Алексей Сергеевич",
    initials: "ПА",
    subject: "Физика",
    reason: "Конференция",
    period: "19 апреля",
    lessonsToday: 3,
    status: "confirmed",
  },
  {
    id: 3,
    name: "Сидорова Елена Викторовна",
    initials: "СЕ",
    subject: "Химия",
    reason: "Личные обстоятельства",
    period: "19-20 апреля",
    lessonsToday: 5,
    status: "pending",
  },
]

const statusConfig = {
  confirmed: { label: "Подтверждено", className: "bg-primary/20 text-primary border-primary/30" },
  pending: { label: "Ожидает", className: "bg-warning/20 text-warning border-warning/30" },
}

export function TeacherAbsences() {
  return (
    <div className="glass-card glow-border rounded-xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/20">
          <UserX className="h-5 w-5 text-destructive" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Отсутствующие учителя</h2>
          <p className="text-sm text-muted-foreground">На сегодня: 3 человека</p>
        </div>
      </div>

      <div className="space-y-4">
        {absences.map((teacher) => {
          const status = statusConfig[teacher.status as keyof typeof statusConfig]
          return (
            <div
              key={teacher.id}
              className="rounded-lg border border-glass-border bg-secondary/20 p-4 transition-all hover:border-primary/30"
            >
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12 border-2 border-glass-border">
                  <AvatarFallback className="bg-primary/20 text-primary">
                    {teacher.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-medium text-foreground">{teacher.name}</h3>
                      <p className="text-sm text-primary">{teacher.subject}</p>
                    </div>
                    <Badge className={status.className}>{status.label}</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {teacher.reason}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {teacher.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {teacher.lessonsToday} уроков сегодня
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
