import { Badge } from "@/components/ui/badge"

export default function SettingsPage() {
  const settings = [
    {
      title: "Интеграции",
      copy: "Подключение WhatsApp, Telegram и внешних каналов уведомлений.",
    },
    {
      title: "AI-режим",
      copy: "Политики автосоздания задач, приоритеты и пороги для замен.",
    },
    {
      title: "Расписание и роли",
      copy: "Матрица сотрудников, кабинетов и правил доступа по школе.",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="page-title">Настройки</h1>
          <p className="page-subtitle mt-2 max-w-3xl">
            Раздел для интеграций, правил AI-завуча и параметров школьного операционного контура.
          </p>
        </div>
        <Badge className="rounded-full border-slate-200 bg-white px-3 py-1 text-slate-500">
          MVP settings
        </Badge>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {settings.map((item) => (
          <section key={item.title} className="panel-card rounded-[24px] p-6">
            <div className="text-lg font-semibold text-slate-800">{item.title}</div>
            <div className="mt-3 text-sm leading-6 text-slate-500">{item.copy}</div>
          </section>
        ))}
      </div>
    </div>
  )
}
