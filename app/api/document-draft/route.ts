import { NextResponse } from "next/server"

import { getDocumentDraft, saveDocumentDraft } from "@/lib/project-store"

const fallbackDraft = {
  title: "Приказ",
  paragraphs: [],
  updatedAt: new Date(0).toISOString(),
}

export async function GET() {
  const draft = await getDocumentDraft(fallbackDraft)
  return NextResponse.json(draft)
}

export async function PUT(request: Request) {
  const body = await request.json()

  if (!Array.isArray(body?.paragraphs)) {
    return NextResponse.json({ error: "paragraphs array is required" }, { status: 400 })
  }

  const draft = await saveDocumentDraft({
    title: String(body.title || "Приказ"),
    paragraphs: body.paragraphs.map((item: unknown) => String(item)),
    updatedAt: new Date().toISOString(),
  })

  return NextResponse.json(draft)
}
