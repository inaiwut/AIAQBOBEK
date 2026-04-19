import { MessageSquareText, UtensilsCrossed, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getDashboardData } from "@/lib/school-data"
import { cn } from "@/lib/utils"

export default async function AttendancePage() {
  const data = await getDashboardData()
  const missingRows = data.attendance.classes.filter((item) => item.status === "missing")
  const reportedRows = data.attendance.classes.filter((item) => item.status === "reported")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground glow-text">Посещаемость</h1>
        <p className="text-muted-foreground">
          Attendance из рабочих сообщений с готовой сводкой для столовой и контролем пропусков.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glass-card glow-border border-glass-border">
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-xl bg-primary/15 p-3 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Присутствуют</p>
              <p className="text-3xl font-bold text-primary">{data.attendance.summary.present}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card glow-border border-glass-border">
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-xl bg-warning/15 p-3 text-warning">
              <MessageSquareText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Не отчитались</p>
              <p className="text-3xl font-bold text-warning">{missingRows.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card glow-border border-glass-border">
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-xl bg-success/15 p-3 text-success">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Порций в столовую</p>
              <p className="text-3xl font-bold text-success">{data.attendance.summary.meals}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="glass-card glow-border border-glass-border xl:col-span-2">
          <CardHeader>
            <CardTitle>Классы и attendance</CardTitle>
            <CardDescription>Данные объединены из JSON второго проекта и нагрузки из Excel.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Класс</TableHead>
                  <TableHead>Контингент</TableHead>
                  <TableHead>Присутствуют</TableHead>
                  <TableHead>Отсутствуют</TableHead>
                  <TableHead>Покрытие</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Сообщение</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.attendance.classes.map((row) => (
                  <TableRow key={row.className}>
                    <TableCell className="font-medium text-foreground">{row.className}</TableCell>
                    <TableCell>{row.enrolled}</TableCell>
                    <TableCell className="text-success">{row.present}</TableCell>
                    <TableCell className="text-warning">{row.absent}</TableCell>
                    <TableCell className="min-w-44">
                      <div className="space-y-2">
                        <Progress value={row.coverage} className="h-2.5" />
                        <div className="text-xs text-muted-foreground">{row.coverage}% от контингента</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={cn(
                          "border",
                          row.status === "reported"
                            ? "border-success/30 bg-success/10 text-success"
                            : "border-warning/30 bg-warning/10 text-warning",
                        )}
                      >
                        {row.status === "reported" ? "есть отчет" : "ожидается"}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-sm whitespace-normal text-muted-foreground">{row.message}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="glass-card glow-border border-glass-border">
            <CardHeader>
              <CardTitle>Классы без отчета</CardTitle>
              <CardDescription>Кому нужен авто-reminder до 09:00.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {missingRows.length ? (
                missingRows.map((row) => (
                  <div key={row.className} className="rounded-xl border border-warning/30 bg-warning/10 px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-foreground">{row.className}</span>
                      <Badge className="border-warning/30 bg-transparent text-warning">нет данных</Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{row.message}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
                  Все классы уже закрыли attendance-отчет.
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card glow-border border-glass-border">
            <CardHeader>
              <CardTitle>Топ по присутствию</CardTitle>
              <CardDescription>Классы с лучшим покрытием на текущий момент.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {reportedRows
                .sort((left, right) => right.coverage - left.coverage)
                .slice(0, 5)
                .map((row) => (
                  <div key={row.className} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-foreground">{row.className}</span>
                      <span className="text-muted-foreground">{row.coverage}%</span>
                    </div>
                    <Progress value={row.coverage} className="h-2.5" />
                  </div>
                ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
