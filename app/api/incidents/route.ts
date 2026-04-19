import { NextResponse } from "next/server"

import { addIncident, getIncidents } from "@/lib/project-store"

export async function GET() {
  const incidents = await getIncidents()
  return NextResponse.json(incidents)
}

export async function POST(request: Request) {
  const body = await request.json()

  if (!body?.title || !body?.assignee) {
    return NextResponse.json({ error: "title and assignee are required" }, { status: 400 })
  }

  const incident = await addIncident({
    text: String(body.title).trim(),
    assigned_to: String(body.assignee).trim(),
    priority: body.urgent ? "critical" : "high",
    status: "new",
    board_status: "new",
    created_at: new Date().toISOString(),
  })

  return NextResponse.json(incident, { status: 201 })
}
