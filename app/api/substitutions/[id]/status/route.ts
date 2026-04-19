import { NextResponse } from "next/server"

import { updateSubstitutionBoardStatus } from "@/lib/project-store"

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params
  const body = await request.json()
  const nextStatus = body?.boardStatus

  if (!nextStatus) {
    return NextResponse.json({ error: "boardStatus is required" }, { status: 400 })
  }

  const substitution = await updateSubstitutionBoardStatus(id, nextStatus)
  if (!substitution) {
    return NextResponse.json({ error: "substitution not found" }, { status: 404 })
  }

  return NextResponse.json(substitution)
}
