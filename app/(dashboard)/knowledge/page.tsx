import { FileText, Scale, ShieldCheck } from "lucide-react"

import { AICenterWorkspace } from "@/components/knowledge/ai-center-workspace"
import { Badge } from "@/components/ui/badge"
import { getDashboardData } from "@/lib/school-data"

export default async function KnowledgePage() {
  const data = await getDashboardData()

  const cards = [
    {
      title: "Санитарные правила",
      icon: ShieldCheck,
      value: "№76",
      copy: "Основа для проверок кабинетов, питания и медобеспечения.",
    },
    {
      title: "Приказной шаблон",
      icon: FileText,
      value: "№110",
      copy: "Хорошая опора для внутренних распоряжений, сроков и ответственных.",
    },
    {
      title: "Юридический контур",
      icon: Scale,
      value: `${data.regulations.length} docs`,
      copy: "Нормативная база для AI-помощника и document preview.",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="page-title">ИИ-Ассистент</h1>
          <p className="page-subtitle mt-2 max-w-3xl">
            Центр приказов и управленческих документов: чат, голосовые команды и мгновенный preview финального листа.
          </p>
        </div>
        <Badge className="rounded-full border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-600">
          RAG connected
        </Badge>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((card) => (
          <section key={card.title} className="panel-card rounded-[24px] p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-slate-500">{card.title}</div>
                <div className="mt-3 text-2xl font-bold text-slate-800">{card.value}</div>
                <div className="mt-2 text-sm leading-6 text-slate-500">{card.copy}</div>
              </div>
              <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                <card.icon className="h-5 w-5" />
              </div>
            </div>
          </section>
        ))}
      </div>

      <AICenterWorkspace regulations={data.regulations} initialDraft={data.documentDraft} />
    </div>
  )
}
