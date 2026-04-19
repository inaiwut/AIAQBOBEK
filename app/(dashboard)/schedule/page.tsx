import { AlertTriangle, CalendarRange, UsersRound } from "lucide-react"

import { SmartScheduleBoard } from "@/components/schedule/smart-schedule-board"
import { Badge } from "@/components/ui/badge"
import { getDashboardData } from "@/lib/school-data"

function normalizeText(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim()
}

export default async function SchedulePage() {
  const data = await getDashboardData()

  const columns = Array.from(new Map(data.dailySchedule.map((slot) => [slot.lesson, { lesson: slot.lesson, time: slot.time }])).values()).sort(
    (left, right) => left.lesson - right.lesson,
  )

  const teacherRows = data.teacherInsights.slice(0, 8).map((teacher) => {
    const signature = normalizeText(teacher.teacherName.split(/\s+/)[0] || teacher.teacherName)
    const slots = data.dailySchedule
      .filter((slot) => normalizeText(slot.subject_teacher).includes(signature))
      .map((slot) => ({
        id: `${teacher.teacherName}-${slot.lesson}-${slot.class}`,
        lesson: slot.lesson,
        time: slot.time,
        title: slot.subject_teacher.split(" ").slice(0, 2).join(" "),
        subtitle: `${slot.room || "каб."} · ${slot.class}`,
        type: "lesson" as const,
        details: {
          room: slot.room,
          className: slot.class,
          recommendation: `Оставить ${teacher.teacherName} в текущем слоте. Комнаты: ${teacher.rooms.join(", ") || "не указаны"}.`,
        },
      }))

    return {
      id: teacher.teacherName,
      name: teacher.teacherName,
      meta: `Учитель · максимум ${teacher.maxDailyLessons} уроков`,
      kind: "teacher" as const,
      slots,
    }
  })

  const supportRows = [
    {
      id: "absence-monitor",
      name: "Мониторинг отсутствий",
      meta: "Операционный контур завуча",
      kind: "support" as const,
      slots: data.substitutions.map((item) => ({
        id: `absence-${item.class}-${item.lesson}`,
        lesson: item.lesson,
        time: item.time,
        title: item.absent_teacher || "Отсутствующий педагог",
        subtitle: `${item.class} · кабинет ${item.room || "-"}`,
        type: "absence" as const,
        details: {
          room: item.room,
          className: item.class,
          reason: item.reason?.join("; ") || "Педагог отсутствует, причина уточняется.",
          recommendation: "Проверить ручной fallback или назначить supervised self-study.",
        },
      })),
    },
    {
      id: "substitution-hub",
      name: "Контур замен",
      meta: "Рекомендации AI по срочным перестановкам",
      kind: "support" as const,
      slots: data.substitutions.map((item) => ({
        id: `substitution-${item.class}-${item.lesson}`,
        lesson: item.lesson,
        time: item.time,
        title: `${item.subject}`,
        subtitle: `${item.class} · ${item.room || "каб."}`,
        type: "substitution" as const,
        details: {
          room: item.room,
          className: item.class,
          reason: item.absent_teacher || "Нужна замена педагога.",
          recommendation: item.reason?.join("; ") || "Подобрать ближайшего доступного педагога схожего профиля.",
        },
      })),
    },
    ...data.staffDirectory
      .filter((person) => person.type !== "admin")
      .slice(0, 4)
      .map((person) => ({
        id: person.id,
        name: person.name,
        meta: person.role,
        kind: "support" as const,
        slots: (person.default_plan?.[data.defaultDay] || []).map((block, index) => {
          const lesson = columns[index]?.lesson ?? index + 1
          const time = columns[index]?.time ?? block.time
          return {
            id: `${person.id}-${lesson}-${index}`,
            lesson,
            time,
            title: block.title,
            subtitle: `${person.department || person.role} · ${block.time}`,
            type: "lesson" as const,
            details: {
              reason: "Плановая задача сотрудника.",
              recommendation: `Сохранить слот ${person.name} без изменений.`,
            },
          }
        }),
      })),
  ]

  const summary = [
    {
      label: "Учителя в сетке",
      value: teacherRows.length,
      icon: UsersRound,
      tone: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "Проблемные замены",
      value: data.substitutions.length,
      icon: AlertTriangle,
      tone: "text-orange-600 bg-orange-50",
    },
    {
      label: "Конфликты",
      value: data.scheduleConflicts.length,
      icon: CalendarRange,
      tone: "text-red-600 bg-red-50",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="page-title">Умное расписание</h1>
          <p className="page-subtitle mt-2 max-w-3xl">
            Grid view по сотрудникам: учителя, техперсонал, отсутствия и AI-рекомендации по заменам.
          </p>
        </div>
        <Badge className="rounded-full border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-600">
          {data.defaultDay}
        </Badge>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {summary.map((item) => (
          <section key={item.label} className="panel-card rounded-[24px] p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm text-slate-500">{item.label}</div>
                <div className="mt-3 text-[30px] font-bold text-slate-800">{item.value}</div>
              </div>
              <div className={`rounded-2xl p-3 ${item.tone}`}>
                <item.icon className="h-5 w-5" />
              </div>
            </div>
          </section>
        ))}
      </div>

      <SmartScheduleBoard
        dayLabel={data.defaultDay}
        columns={columns}
        rows={[...teacherRows, ...supportRows]}
      />
    </div>
  )
}
