"use client"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const timeSlots = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "12:30",
  "13:30",
  "14:30",
  "15:30",
]

const rooms = [
  { id: "101", name: "101", floor: 1, type: "classroom" },
  { id: "102", name: "102", floor: 1, type: "classroom" },
  { id: "103", name: "103", floor: 1, type: "classroom" },
  { id: "201", name: "201", floor: 2, type: "classroom" },
  { id: "202", name: "202", floor: 2, type: "lab" },
  { id: "203", name: "203", floor: 2, type: "classroom" },
  { id: "301", name: "301", floor: 3, type: "lab" },
  { id: "302", name: "302", floor: 3, type: "classroom" },
  { id: "303", name: "303", floor: 3, type: "computer" },
  { id: "gym", name: "Спортзал", floor: 1, type: "gym" },
]

// Generate schedule data
const scheduleData: Record<string, Record<string, { subject: string; class: string; teacher: string; conflict?: boolean } | null>> = {
  "101": {
    "08:30": { subject: "Математика", class: "9А", teacher: "Козлова Н.П." },
    "09:30": { subject: "Русский", class: "9А", teacher: "Белова Т.К." },
    "10:30": null,
    "11:30": { subject: "История", class: "10Б", teacher: "Орлов М.С." },
    "12:30": null,
    "13:30": { subject: "География", class: "8В", teacher: "Лебедев А.Н." },
    "14:30": null,
    "15:30": null,
  },
  "102": {
    "08:30": null,
    "09:30": { subject: "Литература", class: "11А", teacher: "Смирнова О.В." },
    "10:30": { subject: "Литература", class: "11Б", teacher: "Смирнова О.В." },
    "11:30": null,
    "12:30": { subject: "Обществ.", class: "9Б", teacher: "Попова Е.И." },
    "13:30": null,
    "14:30": null,
    "15:30": null,
  },
  "103": {
    "08:30": { subject: "Английский", class: "7А", teacher: "Миллер А.В." },
    "09:30": { subject: "Английский", class: "7Б", teacher: "Миллер А.В." },
    "10:30": { subject: "Английский", class: "8А", teacher: "Миллер А.В." },
    "11:30": null,
    "12:30": null,
    "13:30": { subject: "Немецкий", class: "10А", teacher: "Шмидт К.Л." },
    "14:30": null,
    "15:30": null,
  },
  "201": {
    "08:30": { subject: "Биология", class: "10А", teacher: "Зайцева М.К." },
    "09:30": null,
    "10:30": { subject: "Биология", class: "10Б", teacher: "Зайцева М.К." },
    "11:30": { subject: "Экология", class: "11А", teacher: "Зайцева М.К." },
    "12:30": null,
    "13:30": null,
    "14:30": null,
    "15:30": null,
  },
  "202": {
    "08:30": null,
    "09:30": { subject: "Химия", class: "9А", teacher: "Федорова А.К." },
    "10:30": { subject: "Химия", class: "9Б", teacher: "Федорова А.К." },
    "11:30": null,
    "12:30": { subject: "Химия", class: "10А", teacher: "Федорова А.К." },
    "13:30": { subject: "Химия", class: "11А", teacher: "Федорова А.К." },
    "14:30": null,
    "15:30": null,
  },
  "203": {
    "08:30": { subject: "Математика", class: "8А", teacher: "Соколов П.В." },
    "09:30": { subject: "Математика", class: "8Б", teacher: "Соколов П.В." },
    "10:30": null,
    "11:30": { subject: "Алгебра", class: "9А", teacher: "Соколов П.В." },
    "12:30": null,
    "13:30": null,
    "14:30": null,
    "15:30": null,
  },
  "301": {
    "08:30": null,
    "09:30": { subject: "Физика", class: "10А", teacher: "Николаев В.И." },
    "10:30": { subject: "Математика", class: "9А", teacher: "Козлова Н.П.", conflict: true },
    "11:30": { subject: "Физика", class: "11А", teacher: "Николаев В.И." },
    "12:30": null,
    "13:30": { subject: "Физика", class: "11Б", teacher: "Николаев В.И." },
    "14:30": null,
    "15:30": null,
  },
  "302": {
    "08:30": { subject: "Информатика", class: "9А", teacher: "Громов Д.С." },
    "09:30": null,
    "10:30": { subject: "Информатика", class: "10А", teacher: "Громов Д.С." },
    "11:30": { subject: "Информатика", class: "10Б", teacher: "Громов Д.С." },
    "12:30": null,
    "13:30": null,
    "14:30": { subject: "Программ.", class: "11А", teacher: "Громов Д.С." },
    "15:30": null,
  },
  "303": {
    "08:30": null,
    "09:30": { subject: "ИКТ", class: "7А", teacher: "Кузнецов И.Р." },
    "10:30": { subject: "ИКТ", class: "7Б", teacher: "Кузнецов И.Р." },
    "11:30": null,
    "12:30": { subject: "ИКТ", class: "8А", teacher: "Кузнецов И.Р." },
    "13:30": { subject: "ИКТ", class: "8Б", teacher: "Кузнецов И.Р." },
    "14:30": null,
    "15:30": null,
  },
  "gym": {
    "08:30": { subject: "Физкультура", class: "10А", teacher: "Морозов И.К." },
    "09:30": { subject: "Физкультура", class: "10Б", teacher: "Морозов И.К." },
    "10:30": null,
    "11:30": { subject: "Физкультура", class: "8А", teacher: "Морозов И.К.", conflict: true },
    "12:30": { subject: "Физкультура", class: "9А", teacher: "Волкова Т.М." },
    "13:30": { subject: "Физкультура", class: "9Б", teacher: "Волкова Т.М." },
    "14:30": null,
    "15:30": null,
  },
}

export function RoomGrid() {
  return (
    <div className="glass-card glow-border rounded-xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Сетка кабинетов</h2>
          <p className="text-sm text-muted-foreground">Расписание на сегодня по кабинетам</p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-primary/60" />
            <span className="text-muted-foreground">Занято</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-success/40" />
            <span className="text-muted-foreground">Свободно</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-destructive/60" />
            <span className="text-muted-foreground">Конфликт</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <TooltipProvider delayDuration={200}>
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr>
                <th className="border border-glass-border bg-secondary/30 px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Кабинет
                </th>
                {timeSlots.map((time) => (
                  <th
                    key={time}
                    className="border border-glass-border bg-secondary/30 px-2 py-3 text-center text-sm font-medium text-muted-foreground"
                  >
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id}>
                  <td className="border border-glass-border bg-secondary/20 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{room.name}</span>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px] px-1.5 py-0",
                          room.type === "lab" && "border-accent/50 text-accent",
                          room.type === "computer" && "border-primary/50 text-primary",
                          room.type === "gym" && "border-success/50 text-success"
                        )}
                      >
                        {room.type === "lab" && "Лаб"}
                        {room.type === "computer" && "Комп"}
                        {room.type === "gym" && "Спорт"}
                        {room.type === "classroom" && `Эт.${room.floor}`}
                      </Badge>
                    </div>
                  </td>
                  {timeSlots.map((time) => {
                    const lesson = scheduleData[room.id]?.[time]
                    return (
                      <td
                        key={time}
                        className={cn(
                          "border border-glass-border p-1 text-center",
                          lesson?.conflict && "bg-destructive/20",
                          lesson && !lesson.conflict && "bg-primary/10",
                          !lesson && "bg-success/5"
                        )}
                      >
                        {lesson ? (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div
                                className={cn(
                                  "cursor-pointer rounded px-2 py-1.5 text-xs transition-all hover:scale-105",
                                  lesson.conflict
                                    ? "bg-destructive/30 text-destructive"
                                    : "bg-primary/20 text-primary"
                                )}
                              >
                                <div className="font-medium truncate">{lesson.subject}</div>
                                <div className="text-[10px] opacity-80">{lesson.class}</div>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="glass-card border-glass-border">
                              <div className="text-sm">
                                <p className="font-medium">{lesson.subject}</p>
                                <p className="text-muted-foreground">Класс: {lesson.class}</p>
                                <p className="text-muted-foreground">Учитель: {lesson.teacher}</p>
                                {lesson.conflict && (
                                  <p className="mt-1 text-destructive font-medium">Конфликт!</p>
                                )}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          <div className="h-10 flex items-center justify-center text-[10px] text-success/60">
                            Свободно
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </TooltipProvider>
      </div>
    </div>
  )
}
