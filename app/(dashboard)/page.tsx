import { AlertTriangle, CalendarRange, CheckCircle2, Sparkles, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { getDashboardData } from "@/lib/school-data"
import { cn } from "@/lib/utils"

const toneStyles = {
  critical: "bg-red-50 text-red-600 border-red-200",
  warning: "bg-orange-50 text-orange-600 border-orange-200",
  success: "bg-emerald-50 text-emerald-600 border-emerald-200",
  info: "bg-indigo-50 text-indigo-600 border-indigo-200",
} as const

export default async function DashboardPage() {
  const data = await getDashboardData()
  const topAlerts = data.dashboardAlerts.slice(0, 3)
  const schedulePressure = data.teacherInsights.slice(0, 5)

  const stats = [
    {
      label: "Присутствуют сегодня",
      value: data.attendance.summary.present,
      note: `${data.attendance.summary.meals} порций в столовую`,
      icon: Users,
      accent: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Классы без отчета",
      value: data.attendance.summary.missingClasses.length,
      note: "Нужно дожать attendance до 09:00",
      icon: AlertTriangle,
      accent: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Проблемные слоты",
      value: data.substitutions.length + data.scheduleConflicts.length,
      note: "Замены и сеточные конфликты",
      icon: CalendarRange,
      accent: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "Рекомендации ИИ",
      value: data.recommendations.length,
      note: "Автоматические управленческие подсказки",
      icon: Sparkles,
      accent: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="page-title">Обзор</h1>
          <p className="page-subtitle mt-2 max-w-3xl">
            Главный дашборд школы: attendance, конфликты расписания, ключевые поручения и рекомендации AI-завуча.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge className="rounded-full border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-600">
            {data.defaultDay}
          </Badge>
          <Badge className="rounded-full border-slate-200 bg-white px-3 py-1 text-slate-500">
            Coverage {Math.round(data.attendance.summary.coverageRatio * 100)}%
          </Badge>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-4">
        {stats.map((item) => (
          <section key={item.label} className="panel-card rounded-[28px] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-slate-500">{item.label}</div>
                <div className="mt-3 text-[34px] font-bold leading-none text-slate-800">{item.value}</div>
                <div className="mt-3 text-sm leading-6 text-slate-500">{item.note}</div>
              </div>
              <div className={cn("rounded-2xl p-3", item.bg)}>
                <item.icon className={cn("h-5 w-5", item.accent)} />
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <section className="panel-card rounded-[28px] p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Карта классов</h2>
              <p className="mt-1 text-sm text-slate-500">Кто уже сдал attendance, а кто еще нет.</p>
            </div>
            <Badge className="rounded-full border-slate-200 bg-slate-50 text-slate-500">
              {data.totalStudents} учеников
            </Badge>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.attendance.classes.map((item) => (
              <div key={item.className} className="rounded-[22px] border border-border bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-slate-800">{item.className}</div>
                  <Badge
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs",
                      item.status === "reported"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                        : "border-orange-200 bg-orange-50 text-orange-600",
                    )}
                  >
                    {item.status === "reported" ? "есть отчет" : "ожидание"}
                  </Badge>
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-200">
                  <div
                    className={cn(
                      "h-2 rounded-full",
                      item.status === "reported" ? "bg-indigo-600" : "bg-orange-500",
                    )}
                    style={{ width: `${item.coverage}%` }}
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-3 text-sm">
                  <div>
                    <div className="text-slate-800">{item.present} присутствуют</div>
                    <div className="mt-1 text-slate-500">{item.absent} отсутствуют</div>
                  </div>
                  <div className="text-right text-slate-500">{item.updatedAt}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="panel-card rounded-[28px] p-6">
            <h2 className="text-lg font-semibold text-slate-800">AI-сигналы</h2>
            <p className="mt-1 text-sm text-slate-500">Главные риски, которые требуют внимания директора.</p>

            <div className="mt-5 space-y-3">
              {topAlerts.map((alert) => (
                <div key={alert.title} className={cn("rounded-[20px] border px-4 py-4", toneStyles[alert.tone])}>
                  <div className="font-medium">{alert.title}</div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">{alert.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card rounded-[28px] p-6">
            <h2 className="text-lg font-semibold text-slate-800">Нагрузка по учителям</h2>
            <p className="mt-1 text-sm text-slate-500">Тепловая зона по плотности расписания.</p>

            <div className="mt-5 space-y-4">
              {schedulePressure.map((teacher) => (
                <div key={teacher.teacherName} className="rounded-[20px] border border-border bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-slate-800">{teacher.teacherName}</div>
                      <div className="mt-1 text-xs text-slate-500">
                        {teacher.maxDailyLessons} уроков максимум, streak {teacher.longestStreak}
                      </div>
                    </div>
                    <Badge
                      className={cn(
                        "rounded-full border px-3 py-1",
                        teacher.status === "hot"
                          ? "border-red-200 bg-red-50 text-red-600"
                          : teacher.status === "busy"
                            ? "border-orange-200 bg-orange-50 text-orange-600"
                            : "border-emerald-200 bg-emerald-50 text-emerald-600",
                      )}
                    >
                      {teacher.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card rounded-[28px] p-6">
            <h2 className="text-lg font-semibold text-slate-800">Рекомендации ИИ</h2>
            <div className="mt-5 space-y-3">
              {data.recommendations.map((item) => (
                <div key={item.title} className="rounded-[20px] border border-border bg-indigo-50/60 px-4 py-4">
                  <div className="font-medium text-slate-800">{item.title}</div>
                  <div className="mt-1 text-sm leading-6 text-slate-500">{item.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="panel-card rounded-[28px] p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Рабочий ритм дня</h2>
            <p className="mt-1 text-sm text-slate-500">События, staff-plan и важные точки расписания.</p>
          </div>
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {data.upcomingEvents.map((event) => (
            <div key={`${event.time}-${event.title}`} className="rounded-[22px] border border-border bg-white p-4">
              <div className="text-xs uppercase tracking-[0.14em] text-slate-400">{event.category}</div>
              <div className="mt-3 font-medium leading-6 text-slate-800">{event.title}</div>
              <div className="mt-3 text-sm text-slate-500">{event.time}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
