"use client"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const attendanceData = [
  {
    id: 1,
    name: "Алексеев Дмитрий",
    class: "9А",
    status: "present",
    time: "08:25",
    lessons: [true, true, true, true, true, true],
  },
  {
    id: 2,
    name: "Борисова Анна",
    class: "9А",
    status: "late",
    time: "08:45",
    lessons: [false, true, true, true, true, true],
  },
  {
    id: 3,
    name: "Волков Сергей",
    class: "9Б",
    status: "absent",
    time: "-",
    lessons: [false, false, false, false, false, false],
  },
  {
    id: 4,
    name: "Григорьева Мария",
    class: "9Б",
    status: "excused",
    time: "-",
    lessons: [false, false, false, false, false, false],
  },
  {
    id: 5,
    name: "Дмитриев Павел",
    class: "10А",
    status: "present",
    time: "08:20",
    lessons: [true, true, true, true, true, false],
  },
  {
    id: 6,
    name: "Егорова Екатерина",
    class: "10А",
    status: "present",
    time: "08:15",
    lessons: [true, true, true, true, true, true],
  },
  {
    id: 7,
    name: "Жуков Александр",
    class: "10Б",
    status: "late",
    time: "09:10",
    lessons: [false, false, true, true, true, true],
  },
  {
    id: 8,
    name: "Захарова Ольга",
    class: "11А",
    status: "present",
    time: "08:10",
    lessons: [true, true, true, true, true, true],
  },
]

const statusConfig = {
  present: { label: "Присутствует", variant: "default" as const, className: "bg-success/20 text-success border-success/30" },
  absent: { label: "Отсутствует", variant: "destructive" as const, className: "bg-destructive/20 text-destructive border-destructive/30" },
  late: { label: "Опоздал", variant: "secondary" as const, className: "bg-warning/20 text-warning border-warning/30" },
  excused: { label: "Уважительная", variant: "outline" as const, className: "bg-primary/20 text-primary border-primary/30" },
}

export function AttendanceTable() {
  return (
    <div className="glass-card glow-border rounded-xl overflow-hidden">
      <div className="p-4 border-b border-glass-border">
        <h2 className="text-lg font-semibold text-foreground">Посещаемость по классам</h2>
        <p className="text-sm text-muted-foreground">Сегодня, 19 апреля 2026</p>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-glass-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Ученик</TableHead>
              <TableHead className="text-muted-foreground">Класс</TableHead>
              <TableHead className="text-muted-foreground">Статус</TableHead>
              <TableHead className="text-muted-foreground">Время</TableHead>
              <TableHead className="text-muted-foreground text-center">1</TableHead>
              <TableHead className="text-muted-foreground text-center">2</TableHead>
              <TableHead className="text-muted-foreground text-center">3</TableHead>
              <TableHead className="text-muted-foreground text-center">4</TableHead>
              <TableHead className="text-muted-foreground text-center">5</TableHead>
              <TableHead className="text-muted-foreground text-center">6</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {attendanceData.map((student) => {
              const status = statusConfig[student.status as keyof typeof statusConfig]
              return (
                <TableRow key={student.id} className="border-glass-border hover:bg-secondary/30">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 border border-glass-border">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {student.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{student.class}</TableCell>
                  <TableCell>
                    <Badge variant={status.variant} className={status.className}>
                      {status.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{student.time}</TableCell>
                  {student.lessons.map((present, index) => (
                    <TableCell key={index} className="text-center">
                      <div
                        className={cn(
                          "mx-auto h-6 w-6 rounded-full flex items-center justify-center text-xs font-medium",
                          present
                            ? "bg-success/20 text-success"
                            : "bg-destructive/20 text-destructive"
                        )}
                      >
                        {present ? "+" : "-"}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
