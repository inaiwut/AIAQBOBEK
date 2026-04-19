import { NextResponse } from "next/server"

import { readJsonFile, saveDocumentDraft } from "@/lib/project-store"

type Regulation = {
  code: string
  title: string
  summary: string
  digest?: string[]
  sample_uses?: string[]
}

function extractRegulation(prompt: string, regulations: Regulation[]) {
  const normalized = prompt.toLowerCase()
  return (
    regulations.find((item) => normalized.includes(item.code)) ||
    regulations.find((item) =>
      [item.title, item.summary, ...(item.digest || [])].some((part) =>
        normalized.includes(part.toLowerCase().split(" ").slice(0, 2).join(" ")),
      ),
    ) ||
    regulations.find((item) => item.code === "110") ||
    regulations[0]
  )
}

function extractResponsibles(prompt: string) {
  const rawParts = prompt
    .split(/[.!?]/)
    .map((part) => part.trim())
    .filter(Boolean)

  const names = rawParts
    .flatMap((part) => part.split(/[,:]/))
    .map((part) => part.trim())
    .filter((part) => /^[А-ЯӘІҢҒҮҰҚӨҺ][а-яәіңғүұқөһ]+/u.test(part))

  return Array.from(new Set(names)).slice(0, 3)
}

export async function POST(request: Request) {
  const body = await request.json()
  const prompt = String(body?.prompt || "").trim()

  if (!prompt) {
    return NextResponse.json({ error: "prompt is required" }, { status: 400 })
  }

  const regulations = await readJsonFile<Regulation[]>("regulations.json", [])
  const regulation = extractRegulation(prompt, regulations)
  const responsibles = extractResponsibles(prompt)

  const title = "Приказ"
  const paragraphs = [
    `О реализации управленческого поручения: ${prompt}.`,
    `Во исполнение внутренних задач образовательного комплекса «Aqbobek» и с учетом регламента №${regulation?.code ?? "110"}, ${regulation?.summary?.toLowerCase() || "утвердить порядок действий и ответственных лиц по исполнению поручения"}.`,
    responsibles.length
      ? `Назначить ответственными за исполнение настоящего поручения: ${responsibles.join(", ")}. Ответственным обеспечить координацию, материальную подготовку, информирование команды и фиксацию результата в рабочем контуре школы.`
      : "Назначить ответственными заместителя директора по учебной работе, завхоза и профильного координатора. Ответственным обеспечить координацию, материальную подготовку, информирование команды и фиксацию результата в рабочем контуре школы.",
    regulation?.digest?.[0] ||
      "Контроль исполнения настоящего приказа оставляю за собой. Отчет о выполнении представить в административный контур школы в установленные сроки.",
  ]

  const saved = await saveDocumentDraft({
    title,
    paragraphs,
    updatedAt: new Date().toISOString(),
  })

  return NextResponse.json({
    title,
    paragraphs,
    regulation,
    saved,
  })
}
