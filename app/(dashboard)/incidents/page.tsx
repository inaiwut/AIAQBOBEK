import { Clock3, MessageCircleMore, Sparkles } from "lucide-react"

import { WhatsappTaskBoard, type TaskBoardCard } from "@/components/tasks/whatsapp-task-board"
import { Badge } from "@/components/ui/badge"
import { getDashboardData } from "@/lib/school-data"

function buildDeadline(label: string, urgent = false) {
  return urgent ? `${label} · < 2 часов` : label
}

function normalizeBoardStatus(value: string | undefined): TaskBoardCard["status"] {
  if (value === "done") return "done"
  if (value === "review" || value === "in_review") return "review"
  if (value === "in_progress") return "in_progress"
  return "new"
}

export default async function IncidentsPage() {
  const data = await getDashboardData()

  const seedCards: TaskBoardCard[] = [
    ...data.tasks.map((task, index) => ({
      id: task.id || `task-${index}`,
      title: task.title,
      assignee: task.assignee,
      deadline: buildDeadline(task.deadline || "Сегодня, 17:00", task.priority === "high" || task.priority === "critical"),
      urgent: task.priority === "high" || task.priority === "critical",
      autoCreated: (task.source || "").includes("ai") || (task.source || "").includes("voice"),
      status: normalizeBoardStatus(task.board_status || task.status),
      entityType: "task" as const,
    })),
    ...data.substitutions.map((item, index) => ({
      id: item.id || `sub-${index}`,
      title: `Срочно: найти замену для ${item.class} по предмету «${item.subject}»`,
      assignee: item.substitute_teacher || "Завуч",
      deadline: buildDeadline(item.time, true),
      urgent: true,
      autoCreated: true,
      status: normalizeBoardStatus(item.board_status || (item.status === "approved" ? "done" : item.status === "proposed" ? "review" : "new")),
      entityType: "substitution" as const,
    })),
    ...data.incidents.map((incident, index) => ({
      id: incident.id || `incident-${index}`,
      title: incident.text,
      assignee: incident.assigned_to || "Администрация",
      deadline: buildDeadline("Сегодня, 15:00", incident.priority === "critical"),
      urgent: incident.priority === "critical",
      autoCreated: true,
      status: normalizeBoardStatus(incident.board_status || (incident.status === "resolved" ? "done" : incident.status === "in_progress" ? "in_progress" : "new")),
      entityType: "incident" as const,
    })),
  ]

  const cards =
    seedCards.length > 0
      ? seedCards
      : [
          {
            id: "fallback-1",
            title: "Замена лампочек в актовом зале",
            assignee: "Завхоз",
            deadline: buildDeadline("Сегодня, 12:30", true),
            urgent: true,
            autoCreated: true,
            status: "new" as const,
            entityType: "incident" as const,
          },
          {
            id: "fallback-2",
            title: "Подготовить бейджи и воду для хакатона",
            assignee: "Назкен",
            deadline: buildDeadline("Сегодня, 17:00"),
            urgent: false,
            autoCreated: true,
            status: "in_progress" as const,
            entityType: "task" as const,
          },
          {
            id: "fallback-3",
            title: "Подготовить актовый зал",
            assignee: "Айгерим",
            deadline: buildDeadline("Завтра, 09:00"),
            urgent: false,
            autoCreated: true,
            status: "review" as const,
            entityType: "task" as const,
          },
          {
            id: "fallback-4",
            title: "Собрать dining summary по attendance",
            assignee: "Секретарь",
            deadline: buildDeadline("Выполнено"),
            urgent: false,
            autoCreated: false,
            status: "done" as const,
            entityType: "task" as const,
          },
        ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="page-title">Задачи (WhatsApp)</h1>
          <p className="page-subtitle mt-2 max-w-3xl">
            Лента задач из рабочих чатов и голосовых сообщений директора с автоматическим распределением по статусам.
          </p>
        </div>
        <Badge className="rounded-full border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-600">
          Live intake ready
        </Badge>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <section className="panel-card rounded-[24px] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm text-slate-500">Новые из WhatsApp</div>
              <div className="mt-3 text-[30px] font-bold text-slate-800">{cards.filter((card) => card.status === "new").length}</div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
              <MessageCircleMore className="h-5 w-5" />
            </div>
          </div>
        </section>

        <section className="panel-card rounded-[24px] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm text-slate-500">Созданы автоматически</div>
              <div className="mt-3 text-[30px] font-bold text-slate-800">{cards.filter((card) => card.autoCreated).length}</div>
            </div>
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
        </section>

        <section className="panel-card rounded-[24px] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm text-slate-500">Срочные дедлайны</div>
              <div className="mt-3 text-[30px] font-bold text-slate-800">{cards.filter((card) => card.urgent).length}</div>
            </div>
            <div className="rounded-2xl bg-red-50 p-3 text-red-600">
              <Clock3 className="h-5 w-5" />
            </div>
          </div>
        </section>
      </div>

      <WhatsappTaskBoard cards={cards} />
    </div>
  )
}
