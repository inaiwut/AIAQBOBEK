import { NextResponse } from "next/server"

import { updateTaskBoardStatus } from "@/lib/project-store"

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

  const task = await updateTaskBoardStatus(id, nextStatus)
  if (!task) {
    return NextResponse.json({ error: "task not found" }, { status: 404 })
  }

  return NextResponse.json(task)
}
