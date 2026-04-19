"use client"

import { useMemo, useState } from "react"
import {
  Check,
  Copy,
  Edit3,
  FileDown,
  Loader2,
  Mic,
  Printer,
  RefreshCcw,
  Send,
  SendHorizonal,
  Sparkles,
  WandSparkles,
  X,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Regulation = {
  code: string
  title: string
  summary: string
  digest?: string[]
  sample_uses?: string[]
}

type Message = {
  id: string
  role: "assistant" | "user"
  text: string
}

type AIWorkspaceProps = {
  regulations: Regulation[]
  initialDraft: {
    title: string
    paragraphs: string[]
    updatedAt: string
  }
}

const quickPrompts = [
  "Подготовь приказ о школьном хакатоне на следующей неделе",
  "Сделай понятный приказ по санитарному обходу кабинетов",
  "Сформируй распоряжение по срочным заменам учителей на сегодня",
  "Подготовь внутренний приказ о сборе attendance к 09:00",
]

const initialMessages: Message[] = [
  {
    id: "m1",
    role: "assistant",
    text: "Могу сгенерировать приказ, переписать его человеческим языком, выделить ответственных и сразу подготовить документ к печати.",
  },
]

export function AICenterWorkspace({ regulations, initialDraft }: AIWorkspaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("Подготовь приказ о проведении школьного хакатона на следующей неделе")
  const [hoveredParagraph, setHoveredParagraph] = useState<number | null>(null)
  const [editingParagraph, setEditingParagraph] = useState<number | null>(null)
  const [draftText, setDraftText] = useState("")
  const [paragraphs, setParagraphs] = useState(initialDraft.paragraphs)
  const [draftUpdatedAt, setDraftUpdatedAt] = useState(initialDraft.updatedAt)
  const [statusMessage, setStatusMessage] = useState("Документ готов к генерации, правке и отправке исполнителю.")
  const [isBusy, setIsBusy] = useState(false)

  const selectedRegulation = useMemo(() => {
    const normalized = input.toLowerCase()
    return (
      regulations.find((item) => normalized.includes(item.code)) ||
      regulations.find((item) => item.code === "110") ||
      regulations[0]
    )
  }, [input, regulations])

  async function persistDraft(nextParagraphs: string[]) {
    const response = await fetch("/api/document-draft", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: initialDraft.title || "Приказ",
        paragraphs: nextParagraphs,
      }),
    })

    if (!response.ok) {
      throw new Error("Не удалось сохранить черновик")
    }

    const saved = await response.json()
    setDraftUpdatedAt(saved.updatedAt)
    return saved
  }

  async function generateDocument(prompt: string) {
    if (!prompt.trim()) return

    setIsBusy(true)
    setMessages((current) => [...current, { id: `${Date.now()}-user`, role: "user", text: prompt }])

    const response = await fetch("/api/document-generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    })

    if (!response.ok) {
      setStatusMessage("Не удалось сгенерировать приказ. Проверь API document-generate.")
      setIsBusy(false)
      return
    }

    const result = await response.json()
    setParagraphs(result.paragraphs)
    setDraftUpdatedAt(result.saved.updatedAt)
    setMessages((current) => [
      ...current,
      {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        text: `Черновик собран на основе приказа №${result.regulation?.code ?? selectedRegulation?.code ?? "110"}. Документ обновлен и сохранен.`,
      },
    ])
    setStatusMessage(`Приказ сгенерирован и сохранен. Основа: №${result.regulation?.code ?? selectedRegulation?.code ?? "110"}.`)
    setIsBusy(false)
  }

  async function handleSend() {
    await generateDocument(input)
    setInput("")
  }

  function openEditor(index: number) {
    setEditingParagraph(index)
    setDraftText(paragraphs[index] ?? "")
  }

  async function saveEdit() {
    if (editingParagraph === null) return

    try {
      setIsBusy(true)
      const nextParagraphs = paragraphs.map((item, index) => (index === editingParagraph ? draftText : item))
      setParagraphs(nextParagraphs)
      await persistDraft(nextParagraphs)
      setEditingParagraph(null)
      setStatusMessage("Абзац обновлен и сохранен в черновике приказа.")
    } catch {
      setStatusMessage("Не удалось сохранить правку абзаца.")
    } finally {
      setIsBusy(false)
    }
  }

  async function copyDocument() {
    const text = [initialDraft.title || "Приказ", ...paragraphs].join("\n\n")
    await navigator.clipboard.writeText(text)
    setStatusMessage("Текст приказа скопирован в буфер обмена.")
  }

  function exportDocument(mode: "print" | "pdf" | "send") {
    if (mode === "send") {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant-send`,
          role: "assistant",
          text: "Документ отправлен исполнителю как новый пакет поручений и рабочий черновик приказа.",
        },
      ])
      setStatusMessage("Черновик переслан исполнителю.")
      return
    }

    const popup = window.open("", "_blank", "width=900,height=1200")
    if (!popup) {
      setStatusMessage("Не удалось открыть окно печати. Разреши pop-up в браузере.")
      return
    }

    const html = `
      <html>
        <head>
          <title>Приказ</title>
          <style>
            body { font-family: Georgia, 'Times New Roman', serif; padding: 48px; color: #1e293b; }
            h1 { text-align: center; text-transform: uppercase; letter-spacing: 0.22em; margin-bottom: 28px; }
            p { line-height: 1.9; font-size: 16px; }
          </style>
        </head>
        <body>
          <h1>${initialDraft.title || "Приказ"}</h1>
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </body>
      </html>
    `

    popup.document.write(html)
    popup.document.close()
    popup.focus()
    popup.print()
    setStatusMessage(mode === "pdf" ? "Открылось окно печати: выбери “Сохранить как PDF”." : "Открылось окно печати приказа.")
  }

  function injectVoiceSample() {
    setInput("Подготовь приказ: Айгерим отвечает за актовый зал, Назкен за воду и бейджи, дедлайн до пятницы.")
    setStatusMessage("Голосовой шаблон подставлен в поле. Можно сразу нажать “Отправить”.")
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[450px_minmax(0,1fr)]">
      <section className="hero-panel relative flex min-h-[780px] flex-col rounded-[30px] section-enter overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-r from-indigo-100/80 via-white to-sky-100/70" />

        <div className="relative border-b border-border px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">ИИ-Ассистент</h2>
              <p className="mt-1 text-sm text-slate-500">Генерация приказов, понятные формулировки и мгновенный preview документа.</p>
            </div>
            <div className="rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs text-indigo-600 shadow-sm">
              Приказ №{selectedRegulation?.code ?? "110"}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => setInput(prompt)}
                className="rounded-full border border-border bg-white px-3 py-2 text-xs text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex-1 space-y-4 overflow-y-auto px-6 py-6">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn("flex section-enter", message.role === "user" ? "justify-end" : "justify-start")}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-[22px] px-4 py-3 text-[14px] leading-[1.5] shadow-sm",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-white text-slate-800",
                )}
              >
                {message.text}
              </div>
            </div>
          ))}

          {isBusy && (
            <div className="flex justify-start">
              <div className="shimmer-line max-w-[80%] rounded-[22px] border border-border bg-white px-4 py-3 text-sm text-slate-500">
                ИИ готовит новый черновик приказа...
              </div>
            </div>
          )}
        </div>

        <div className="relative border-t border-border px-6 py-5">
          <div className="rounded-[28px] border border-border bg-white p-3 shadow-sm">
            <div className="relative flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-slate-500" onClick={injectVoiceSample}>
                <Mic className="h-4 w-4" />
              </Button>
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSend()
                }}
                placeholder="Напиши задачу директора или тему приказа..."
                className="h-11 border-0 bg-transparent px-1 text-[14px] shadow-none focus-visible:ring-0"
              />
              <Button variant="outline" className="rounded-full border-border bg-white" onClick={() => generateDocument(input)} disabled={isBusy}>
                {isBusy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                Сгенерировать
              </Button>
              <Button onClick={handleSend} className="rounded-full px-4" disabled={isBusy}>
                <Send className="mr-2 h-4 w-4" />
                Отправить
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4 section-enter">
        <div className="hero-panel flex flex-wrap items-center justify-between gap-3 rounded-[26px] px-6 py-4">
          <div>
            <div className="text-sm text-slate-500">{statusMessage}</div>
            <div className="mt-1 text-xs text-slate-400">Последнее сохранение: {new Date(draftUpdatedAt).toLocaleString("ru-RU")}</div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" className="gap-2 rounded-full border-border bg-white" onClick={() => exportDocument("print")}>
              <Printer className="h-4 w-4" />
              Печать
            </Button>
            <Button variant="outline" className="gap-2 rounded-full border-border bg-white" onClick={() => exportDocument("pdf")}>
              <FileDown className="h-4 w-4" />
              Экспорт в PDF
            </Button>
            <Button variant="outline" className="gap-2 rounded-full border-border bg-white" onClick={copyDocument}>
              <Copy className="h-4 w-4" />
              Копировать
            </Button>
            <Button variant="outline" className="gap-2 rounded-full border-border bg-white" onClick={() => generateDocument("Перегенерируй приказ в более официальном стиле")} disabled={isBusy}>
              <RefreshCcw className="h-4 w-4" />
              Регенерировать
            </Button>
            <Button className="gap-2 rounded-full px-5" onClick={() => exportDocument("send")}>
              <SendHorizonal className="h-4 w-4" />
              Переслать исполнителю
            </Button>
          </div>
        </div>

        <div className="panel-soft relative flex min-h-[780px] items-start justify-center overflow-hidden rounded-[34px] p-8">
          <div className="animated-orb left-12 top-16 h-28 w-28 bg-indigo-200/40" />
          <div className="animated-orb bottom-16 right-16 h-24 w-24 bg-sky-200/40 [animation-delay:1.3s]" />

          <div className="a4-sheet relative z-10 w-full max-w-[760px] rounded-[20px] px-12 py-14 hover-lift">
            <div className="space-y-8">
              <div className="text-center">
                <div className="font-serif text-[34px] font-semibold uppercase tracking-[0.22em] text-slate-800">{initialDraft.title || "Приказ"}</div>
                <div className="mt-3 text-sm text-slate-500">Образовательный комплекс «Aqbobek»</div>
              </div>

              <div className="space-y-5 font-serif text-[16px] leading-8 text-slate-800">
                {paragraphs.map((paragraph, index) => (
                  <div
                    key={`${index}-${paragraph}`}
                    onMouseEnter={() => setHoveredParagraph(index)}
                    onMouseLeave={() => setHoveredParagraph(null)}
                    className="group relative rounded-xl px-5 py-3 transition-colors hover:bg-slate-50"
                  >
                    {editingParagraph === index ? (
                      <div className="space-y-3">
                        <textarea
                          value={draftText}
                          onChange={(event) => setDraftText(event.target.value)}
                          className="min-h-[150px] w-full rounded-2xl border border-border px-4 py-3 text-[15px] leading-7 text-slate-800 outline-none"
                        />
                        <div className="flex items-center gap-2">
                          <Button size="sm" className="rounded-full" onClick={saveEdit} disabled={isBusy}>
                            {isBusy ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Check className="mr-1 h-4 w-4" />}
                            Сохранить
                          </Button>
                          <Button size="sm" variant="outline" className="rounded-full" onClick={() => setEditingParagraph(null)}>
                            <X className="mr-1 h-4 w-4" />
                            Отмена
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p>{paragraph}</p>
                        <button
                          type="button"
                          onClick={() => openEditor(index)}
                          className={cn(
                            "absolute right-3 top-3 rounded-full border border-border bg-white p-2 text-slate-400 shadow-sm transition-all",
                            hoveredParagraph === index ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                          )}
                          aria-label="Редактировать абзац"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-slate-300 pt-8">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Основание</div>
                  <div className="mt-2 text-sm text-slate-600">{selectedRegulation?.title}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-border">
                    <AvatarFallback className="bg-indigo-50 text-primary">A</AvatarFallback>
                  </Avatar>
                  <div className="text-right text-sm text-slate-600">
                    <div className="font-medium text-slate-800">Администратор</div>
                    <div>Цифровой контур школы</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-sm text-indigo-700">
                <div className="flex items-center gap-2 font-medium">
                  <Sparkles className="h-4 w-4" />
                  ИИ-пометка
                </div>
                <div className="mt-1 text-indigo-600">
                  Документ собран с опорой на нормативный контур и может быть сразу передан исполнителям.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
