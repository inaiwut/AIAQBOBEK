import { NextResponse } from "next/server"

import { updateIncidentBoardStatus } from "@/lib/project-store"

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

  const incident = await updateIncidentBoardStatus(id, nextStatus)
  if (!incident) {
    return NextResponse.json({ error: "incident not found" }, { status: 404 })
  }

  return NextResponse.json(incident)
}
