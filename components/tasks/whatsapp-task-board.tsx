"use client"

import { useMemo, useState } from "react"
import { AlertTriangle, MessageCircleMore, Sparkles } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type TaskBoardCard = {
  id: string
  title: string
  assignee: string
  deadline: string
  urgent: boolean
  autoCreated: boolean
  status: "new" | "in_progress" | "review" | "done"
  entityType: "task" | "incident" | "substitution"
}

type WhatsappTaskBoardProps = {
  cards: TaskBoardCard[]
}

const columns: Array<{ id: TaskBoardCard["status"]; label: string }> = [
  { id: "new", label: "Новые из WhatsApp" },
  { id: "in_progress", label: "В работе" },
  { id: "review", label: "На проверке" },
  { id: "done", label: "Готово" },
]

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

export function WhatsappTaskBoard({ cards: initialCards }: WhatsappTaskBoardProps) {
  const [cards, setCards] = useState(initialCards)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [taskForm, setTaskForm] = useState({
    title: "",
    assignee: "",
    deadline: "",
    urgent: false,
    autoCreated: true,
  })
  const [incidentForm, setIncidentForm] = useState({
    title: "",
    assignee: "",
    deadline: "",
    urgent: true,
  })

  const summary = useMemo(
    () => ({
      total: cards.length,
      urgent: cards.filter((card) => card.urgent).length,
      auto: cards.filter((card) => card.autoCreated).length,
    }),
    [cards],
  )

  async function moveCard(cardId: string, nextStatus: TaskBoardCard["status"]) {
    const targetCard = cards.find((card) => card.id === cardId)
    if (!targetCard) return

    setCards((current) =>
      current.map((card) => (card.id === cardId ? { ...card, status: nextStatus } : card)),
    )

    const routeBase =
      targetCard.entityType === "task"
        ? "/api/tasks"
        : targetCard.entityType === "incident"
          ? "/api/incidents"
          : "/api/substitutions"

    await fetch(`${routeBase}/${targetCard.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ boardStatus: nextStatus }),
    })
  }

  async function addTask() {
    if (!taskForm.title.trim() || !taskForm.assignee.trim()) return
    setIsSaving(true)

    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: taskForm.title.trim(),
        assignee: taskForm.assignee.trim(),
        deadline: taskForm.deadline.trim() || "Сегодня, 18:00",
        urgent: taskForm.urgent,
        autoCreated: taskForm.autoCreated,
      }),
    })
    const created = await response.json()

    if (response.ok) {
      setCards((current) => [
        {
          id: created.id,
          title: created.title,
          assignee: created.assignee,
          deadline: created.deadline || "Сегодня, 18:00",
          urgent: created.priority === "high" || created.priority === "critical",
          autoCreated: (created.source || "").includes("ai"),
          status: created.board_status || "new",
          entityType: "task",
        },
        ...current,
      ])
    }

    setTaskForm({
      title: "",
      assignee: "",
      deadline: "",
      urgent: false,
      autoCreated: true,
    })
    setIsSaving(false)
  }

  async function addIncident() {
    if (!incidentForm.title.trim() || !incidentForm.assignee.trim()) return
    setIsSaving(true)

    const response = await fetch("/api/incidents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: incidentForm.title.trim(),
        assignee: incidentForm.assignee.trim(),
        deadline: incidentForm.deadline.trim() || "Немедленно",
        urgent: incidentForm.urgent,
      }),
    })
    const created = await response.json()

    if (response.ok) {
      setCards((current) => [
        {
          id: created.id,
          title: `Инцидент: ${created.text}`,
          assignee: created.assigned_to,
          deadline: incidentForm.deadline.trim() || "Немедленно",
          urgent: created.priority === "critical" || created.priority === "high",
          autoCreated: true,
          status: created.board_status || "new",
          entityType: "incident",
        },
        ...current,
      ])
    }

    setIncidentForm({
      title: "",
      assignee: "",
      deadline: "",
      urgent: true,
    })
    setIsSaving(false)
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 xl:grid-cols-2">
        <section className="panel-card rounded-[24px] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Создать задачу</h2>
              <p className="mt-1 text-sm text-slate-500">Ручной intake для поручений директора и ассистента.</p>
            </div>
            <Sparkles className="h-5 w-5 text-primary" />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Input
              value={taskForm.title}
              onChange={(event) => setTaskForm((current) => ({ ...current, title: event.target.value }))}
              placeholder="Текст задачи"
              className="h-11 rounded-2xl border-border bg-white"
            />
            <Input
              value={taskForm.assignee}
              onChange={(event) => setTaskForm((current) => ({ ...current, assignee: event.target.value }))}
              placeholder="Исполнитель"
              className="h-11 rounded-2xl border-border bg-white"
            />
            <Input
              value={taskForm.deadline}
              onChange={(event) => setTaskForm((current) => ({ ...current, deadline: event.target.value }))}
              placeholder="Дедлайн"
              className="h-11 rounded-2xl border-border bg-white"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTaskForm((current) => ({ ...current, urgent: !current.urgent }))}
                className={cn(
                  "rounded-full border px-3 py-2 text-sm",
                  taskForm.urgent ? "border-red-200 bg-red-50 text-red-600" : "border-border bg-white text-slate-500",
                )}
              >
                Срочно
              </button>
              <button
                type="button"
                onClick={() => setTaskForm((current) => ({ ...current, autoCreated: !current.autoCreated }))}
                className={cn(
                  "rounded-full border px-3 py-2 text-sm",
                  taskForm.autoCreated ? "border-indigo-200 bg-indigo-50 text-indigo-600" : "border-border bg-white text-slate-500",
                )}
              >
                AI / голос
              </button>
            </div>
          </div>

          <Button onClick={addTask} className="mt-4 rounded-full px-5" disabled={isSaving}>
            Добавить задачу
          </Button>
        </section>

        <section className="panel-card rounded-[24px] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Зарегистрировать инцидент</h2>
              <p className="mt-1 text-sm text-slate-500">Новый карточный инцидент сразу попадает в WhatsApp feed.</p>
            </div>
            <AlertTriangle className="h-5 w-5 text-orange-500" />
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <Input
              value={incidentForm.title}
              onChange={(event) => setIncidentForm((current) => ({ ...current, title: event.target.value }))}
              placeholder="Описание инцидента"
              className="h-11 rounded-2xl border-border bg-white"
            />
            <Input
              value={incidentForm.assignee}
              onChange={(event) => setIncidentForm((current) => ({ ...current, assignee: event.target.value }))}
              placeholder="Кому назначить"
              className="h-11 rounded-2xl border-border bg-white"
            />
            <Input
              value={incidentForm.deadline}
              onChange={(event) => setIncidentForm((current) => ({ ...current, deadline: event.target.value }))}
              placeholder="Срок реакции"
              className="h-11 rounded-2xl border-border bg-white"
            />
            <button
              type="button"
              onClick={() => setIncidentForm((current) => ({ ...current, urgent: !current.urgent }))}
              className={cn(
                "rounded-full border px-3 py-2 text-sm",
                incidentForm.urgent ? "border-red-200 bg-red-50 text-red-600" : "border-border bg-white text-slate-500",
              )}
            >
              Срочная реакция
            </button>
          </div>

          <Button onClick={addIncident} variant="outline" className="mt-4 rounded-full border-border px-5" disabled={isSaving}>
            Добавить инцидент
          </Button>
        </section>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span className="rounded-full border border-border bg-white px-3 py-2">Всего карточек: {summary.total}</span>
        <span className="rounded-full border border-red-200 bg-red-50 px-3 py-2 text-red-600">Срочных: {summary.urgent}</span>
        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-2 text-indigo-600">AI-созданных: {summary.auto}</span>
        <span>Drag-and-drop: перетащите карточку между колонками.</span>
      </div>

      <div className="overflow-x-auto">
        <div className="flex min-w-[1280px] gap-5">
          {columns.map((column) => {
            const items = cards.filter((card) => card.status === column.id)

            return (
              <div
                key={column.id}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault()
                  if (draggedId) moveCard(draggedId, column.id)
                  setDraggedId(null)
                }}
                className="w-[300px] shrink-0 rounded-[24px] border border-border bg-white p-4 shadow-[0_18px_48px_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-800">{column.label}</h2>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-500">{items.length}</span>
                </div>

                <div className="mt-4 space-y-3">
                  {items.map((card) => (
                    <div
                      key={card.id}
                      draggable
                      onDragStart={() => setDraggedId(card.id)}
                      onDragEnd={() => setDraggedId(null)}
                      className="cursor-grab rounded-[20px] border border-border bg-slate-50 px-4 py-4 shadow-sm transition-transform hover:-translate-y-0.5 active:cursor-grabbing"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                            <MessageCircleMore className="h-4 w-4" />
                          </div>
                          WhatsApp
                        </div>
                        {card.autoCreated && <Sparkles className="h-4 w-4 text-primary" />}
                      </div>

                      <div className="mt-3 text-sm font-medium leading-6 text-slate-800">{card.title}</div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 border border-border">
                            <AvatarFallback className="bg-indigo-50 text-[10px] text-primary">
                              {initials(card.assignee)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-slate-500">{card.assignee}</span>
                        </div>

                        <span className={cn("text-xs font-medium", card.urgent ? "text-red-600" : "text-slate-500")}>
                          {card.deadline}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
