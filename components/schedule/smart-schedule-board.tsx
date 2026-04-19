"use client"

import { useMemo, useState } from "react"
import { CalendarClock, ChevronRight, Sparkles, UserRoundX } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type SlotCard = {
  id: string
  lesson: number
  time: string
  title: string
  subtitle: string
  type: "lesson" | "substitution" | "absence"
  details: {
    reason?: string
    recommendation?: string
    room?: string
    className?: string
  }
}

type ScheduleRow = {
  id: string
  name: string
  meta: string
  kind: "teacher" | "support"
  slots: SlotCard[]
}

type SmartScheduleBoardProps = {
  dayLabel: string
  columns: Array<{ lesson: number; time: string }>
  rows: ScheduleRow[]
}

const tabLabels = [
  { id: "all", label: "Все" },
  { id: "teachers", label: "Учителя" },
  { id: "support", label: "Техперсонал" },
] as const

const cardTone = {
  lesson: "border-l-[#4F46E5] bg-indigo-50/90",
  substitution: "border-l-[#F97316] bg-orange-50/90",
  absence: "border-l-[#DC2626] bg-red-50/90",
} as const

const badgeTone = {
  lesson: "bg-indigo-100 text-indigo-700",
  substitution: "bg-orange-100 text-orange-700",
  absence: "bg-red-100 text-red-700",
} as const

export function SmartScheduleBoard({ dayLabel, columns, rows }: SmartScheduleBoardProps) {
  const [activeTab, setActiveTab] = useState<(typeof tabLabels)[number]["id"]>("all")
  const [selectedSlot, setSelectedSlot] = useState<SlotCard | null>(null)
  const [selectedOwner, setSelectedOwner] = useState<string>("")

  const visibleRows = useMemo(() => {
    if (activeTab === "teachers") {
      return rows.filter((row) => row.kind === "teacher")
    }
    if (activeTab === "support") {
      return rows.filter((row) => row.kind === "support")
    }
    return rows
  }, [activeTab, rows])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex h-10 items-center rounded-2xl border border-border bg-white p-1">
          {tabLabels.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "rounded-xl px-4 text-sm font-medium transition-colors",
                activeTab === tab.id ? "bg-primary text-white" : "text-slate-500 hover:text-slate-800",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm text-slate-500">
          <CalendarClock className="h-4 w-4 text-primary" />
          {dayLabel}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
        <div className="overflow-x-auto">
          <div className="min-w-[1220px]">
            <div className="grid border-b border-border bg-slate-50" style={{ gridTemplateColumns: `220px repeat(${columns.length}, 150px)` }}>
              <div className="sticky left-0 z-10 border-r border-border bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Сотрудники
              </div>
              {columns.map((column) => (
                <div key={`${column.lesson}-${column.time}`} className="border-r border-border px-3 py-4 text-center last:border-r-0">
                  <div className="text-sm font-semibold text-slate-800">{column.lesson}-й урок</div>
                  <div className="mt-1 text-xs text-slate-500">{column.time}</div>
                </div>
              ))}
            </div>

            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid border-b border-border last:border-b-0"
                style={{ gridTemplateColumns: `220px repeat(${columns.length}, 150px)` }}
              >
                <div className="sticky left-0 z-10 flex h-20 flex-col justify-center border-r border-border bg-white px-5">
                  <div className="font-medium text-slate-800">{row.name}</div>
                  <div className="mt-1 text-xs text-slate-500">{row.meta}</div>
                </div>

                {columns.map((column) => {
                  const slot = row.slots.find((item) => item.lesson === column.lesson)

                  return (
                    <div key={`${row.id}-${column.lesson}`} className="flex h-20 items-center border-r border-border px-2 last:border-r-0">
                      {slot ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSlot(slot)
                            setSelectedOwner(row.name)
                          }}
                          className={cn(
                            "h-[64px] w-full rounded-lg border border-border border-l-4 px-3 py-2 text-left transition-transform hover:-translate-y-0.5",
                            cardTone[slot.type],
                          )}
                        >
                          <div className="truncate text-[12px] font-semibold text-slate-800">{slot.title}</div>
                          <div className="mt-1 truncate text-[10px] text-slate-500">{slot.subtitle}</div>
                        </button>
                      ) : (
                        <div className="h-[64px] w-full rounded-lg border border-dashed border-slate-200 bg-slate-50/60" />
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "absolute inset-y-0 right-0 z-20 w-[320px] border-l border-border bg-white shadow-[-12px_0_32px_rgba(15,23,42,0.08)] transition-transform duration-300",
            selectedSlot ? "translate-x-0" : "translate-x-full",
          )}
        >
          {selectedSlot && (
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <div className="text-sm font-semibold text-slate-800">Инфо</div>
                  <div className="mt-1 text-xs text-slate-500">{selectedOwner}</div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedSlot(null)} className="rounded-full">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-5 px-5 py-5">
                <div className={cn("inline-flex rounded-full px-3 py-1 text-xs font-medium", badgeTone[selectedSlot.type])}>
                  {selectedSlot.type === "lesson" ? "Урок" : selectedSlot.type === "substitution" ? "Замена" : "Отсутствие"}
                </div>

                <div>
                  <div className="text-lg font-semibold text-slate-800">{selectedSlot.title}</div>
                  <div className="mt-1 text-sm text-slate-500">{selectedSlot.time}</div>
                </div>

                <div className="rounded-2xl border border-border bg-slate-50 p-4">
                  <div className="text-xs uppercase tracking-[0.16em] text-slate-400">Кабинет и класс</div>
                  <div className="mt-2 text-sm text-slate-700">
                    {selectedSlot.details.room || "Кабинет не указан"}
                    {selectedSlot.details.className ? ` · ${selectedSlot.details.className}` : ""}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-400">
                    <UserRoundX className="h-3.5 w-3.5" />
                    Причина отсутствия
                  </div>
                  <div className="mt-2 text-sm text-slate-700">
                    {selectedSlot.details.reason || "Отсутствие не зафиксировано"}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-indigo-50 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-indigo-500">
                    <Sparkles className="h-3.5 w-3.5" />
                    Рекомендуемая замена (анализ ИИ)
                  </div>
                  <div className="mt-2 text-sm text-slate-700">
                    {selectedSlot.details.recommendation || "Система рекомендует сохранить текущий слот без ручного вмешательства."}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
