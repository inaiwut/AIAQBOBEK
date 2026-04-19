import { NextResponse } from "next/server"

import { addTask, getTasks } from "@/lib/project-store"

export async function GET() {
  const tasks = await getTasks()
  return NextResponse.json(tasks)
}

export async function POST(request: Request) {
  const body = await request.json()

  if (!body?.title || !body?.assignee) {
    return NextResponse.json({ error: "title and assignee are required" }, { status: 400 })
  }

  const task = await addTask({
    title: String(body.title).trim(),
    assignee: String(body.assignee).trim(),
    deadline: String(body.deadline || "").trim() || "Сегодня, 18:00",
    priority: body.urgent ? "high" : "normal",
    source: body.autoCreated ? "dashboard_ai" : "dashboard_manual",
    status: "new",
    board_status: "new",
  })

  return NextResponse.json(task, { status: 201 })
}
