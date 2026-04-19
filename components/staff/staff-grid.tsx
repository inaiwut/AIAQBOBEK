"use client"

import { Mail, Phone, Clock, BookOpen } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const staffData = {
  teachers: [
    {
      id: 1,
      name: "Козлова Наталья Петровна",
      initials: "КН",
      role: "Учитель математики",
      subject: "Математика",
      email: "kozlova@school.kz",
      phone: "+7 (777) 123-45-67",
      workload: 85,
      hoursPerWeek: 34,
      status: "busy",
      classes: ["9А", "9Б", "10А", "11А"],
    },
    {
      id: 2,
      name: "Николаев Виктор Иванович",
      initials: "НВ",
      role: "Учитель физики",
      subject: "Физика",
      email: "nikolaev@school.kz",
      phone: "+7 (777) 234-56-78",
      workload: 72,
      hoursPerWeek: 28,
      status: "available",
      classes: ["10А", "10Б", "11А", "11Б"],
    },
    {
      id: 3,
      name: "Федорова Анна Константиновна",
      initials: "ФА",
      role: "Учитель химии",
      subject: "Химия",
      email: "fedorova@school.kz",
      phone: "+7 (777) 345-67-89",
      workload: 65,
      hoursPerWeek: 26,
      status: "available",
      classes: ["9А", "9Б", "10А", "11А"],
    },
    {
      id: 4,
      name: "Громов Дмитрий Сергеевич",
      initials: "ГД",
      role: "Учитель информатики",
      subject: "Информатика",
      email: "gromov@school.kz",
      phone: "+7 (777) 456-78-90",
      workload: 90,
      hoursPerWeek: 36,
      status: "busy",
      classes: ["9А", "10А", "10Б", "11А"],
    },
    {
      id: 5,
      name: "Смирнова Ольга Владимировна",
      initials: "СО",
      role: "Учитель литературы",
      subject: "Русский/Литература",
      email: "smirnova@school.kz",
      phone: "+7 (777) 567-89-01",
      workload: 78,
      hoursPerWeek: 31,
      status: "available",
      classes: ["10А", "10Б", "11А", "11Б"],
    },
    {
      id: 6,
      name: "Иванова Мария Александровна",
      initials: "ИМ",
      role: "Учитель математики",
      subject: "Математика",
      email: "ivanova@school.kz",
      phone: "+7 (777) 678-90-12",
      workload: 0,
      hoursPerWeek: 32,
      status: "absent",
      classes: ["8А", "8Б", "9А"],
    },
  ],
  admin: [
    {
      id: 7,
      name: "Касымов Ерлан Болатович",
      initials: "КЕ",
      role: "Директор",
      subject: "-",
      email: "director@school.kz",
      phone: "+7 (777) 001-00-01",
      workload: 100,
      hoursPerWeek: 40,
      status: "busy",
      classes: [],
    },
    {
      id: 8,
      name: "Ахметова Гульнар Сериковна",
      initials: "АГ",
      role: "Завуч по УВР",
      subject: "-",
      email: "zavuch@school.kz",
      phone: "+7 (777) 002-00-02",
      workload: 95,
      hoursPerWeek: 38,
      status: "busy",
      classes: [],
    },
    {
      id: 9,
      name: "Тулегенов Асхат Маратович",
      initials: "ТА",
      role: "Завуч по ВР",
      subject: "-",
      email: "zavuch-vr@school.kz",
      phone: "+7 (777) 003-00-03",
      workload: 88,
      hoursPerWeek: 35,
      status: "available",
      classes: [],
    },
  ],
  support: [
    {
      id: 10,
      name: "Сергеев Петр Николаевич",
      initials: "СП",
      role: "Системный администратор",
      subject: "-",
      email: "it@school.kz",
      phone: "+7 (777) 111-11-11",
      workload: 70,
      hoursPerWeek: 40,
      status: "available",
      classes: [],
    },
    {
      id: 11,
      name: "Нурланова Айгуль Бекетовна",
      initials: "НА",
      role: "Библиотекарь",
      subject: "-",
      email: "library@school.kz",
      phone: "+7 (777) 222-22-22",
      workload: 60,
      hoursPerWeek: 36,
      status: "available",
      classes: [],
    },
    {
      id: 12,
      name: "Бекмурзаев Талгат Кайратович",
      initials: "БТ",
      role: "Охрана",
      subject: "-",
      email: "security@school.kz",
      phone: "+7 (777) 333-33-33",
      workload: 100,
      hoursPerWeek: 48,
      status: "busy",
      classes: [],
    },
  ],
}

const statusConfig = {
  available: { label: "Свободен", className: "bg-success/20 text-success border-success/30" },
  busy: { label: "Занят", className: "bg-warning/20 text-warning border-warning/30" },
  absent: { label: "Отсутствует", className: "bg-destructive/20 text-destructive border-destructive/30" },
}

interface StaffGridProps {
  category: "teachers" | "admin" | "support"
}

export function StaffGrid({ category }: StaffGridProps) {
  const staff = staffData[category]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {staff.map((person) => {
        const status = statusConfig[person.status as keyof typeof statusConfig]
        return (
          <div
            key={person.id}
            className="glass-card glow-border rounded-xl p-5 transition-all duration-300 hover:scale-[1.02]"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14 border-2 border-glass-border">
                  <AvatarFallback className="bg-primary/20 text-primary text-lg">
                    {person.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-foreground line-clamp-1">{person.name}</h3>
                  <p className="text-sm text-primary">{person.role}</p>
                </div>
              </div>
              <Badge className={status.className}>{status.label}</Badge>
            </div>

            {/* Contact Info */}
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{person.email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{person.phone}</span>
              </div>
            </div>

            {/* Workload */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  Нагрузка
                </span>
                <span className="font-medium text-foreground">{person.hoursPerWeek}ч/нед</span>
              </div>
              <Progress
                value={person.workload}
                className="mt-2 h-2"
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>{person.workload}%</span>
                {person.workload > 85 && (
                  <span className="text-warning">Высокая нагрузка</span>
                )}
              </div>
            </div>

            {/* Classes */}
            {person.classes.length > 0 && (
              <div className="mt-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <BookOpen className="h-4 w-4" />
                  <span>Классы:</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {person.classes.map((cls) => (
                    <Badge
                      key={cls}
                      variant="outline"
                      className="border-glass-border text-xs"
                    >
                      {cls}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-glass-border hover:bg-primary/20 hover:text-primary"
              >
                Профиль
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-glass-border hover:bg-primary/20 hover:text-primary"
              >
                Расписание
              </Button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
