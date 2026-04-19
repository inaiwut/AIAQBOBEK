import "server-only"

import { promises as fs } from "fs"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")

export type StoredTask = {
  id: string
  title: string
  assignee: string
  deadline?: string
  status?: string
  priority?: string
  source?: string
  board_status?: "new" | "in_progress" | "review" | "done"
}

export type StoredIncident = {
  id: string
  text: string
  type?: string
  status?: string
  action?: string
  assigned_to?: string
  priority?: string
  created_at?: string
  board_status?: "new" | "in_progress" | "review" | "done"
}

export type StoredSubstitution = {
  id: string
  day: string
  time: string
  lesson: number
  class: string
  subject: string
  room?: string
  absent_teacher?: string | null
  substitute_teacher?: string | null
  all_candidates?: unknown[]
  reason?: string[]
  status?: string
  board_status?: "new" | "in_progress" | "review" | "done"
}

export type DocumentDraft = {
  title: string
  paragraphs: string[]
  updatedAt: string
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true })
}

export async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  await ensureDataDir()
  const filePath = path.join(DATA_DIR, filename)

  try {
    const raw = await fs.readFile(filePath, "utf-8")
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export async function writeJsonFile<T>(filename: string, data: T) {
  await ensureDataDir()
  const filePath = path.join(DATA_DIR, filename)
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8")
}

function nowIso() {
  return new Date().toISOString()
}

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export async function getTasks(): Promise<StoredTask[]> {
  const tasks = await readJsonFile<StoredTask[]>("tasks.json", [])
  let changed = false

  const normalized = tasks.map((task) => {
    if (task.id) return task
    changed = true
    return {
      ...task,
      id: createId("task"),
    }
  })

  if (changed) {
    await writeJsonFile("tasks.json", normalized)
  }

  return normalized
}

export async function addTask(input: Omit<StoredTask, "id">) {
  const tasks = await getTasks()
  const task: StoredTask = {
    id: createId("task"),
    source: "dashboard_manual",
    priority: "normal",
    status: "new",
    board_status: "new",
    ...input,
  }
  const next = [task, ...tasks]
  await writeJsonFile("tasks.json", next)
  return task
}

export async function updateTaskBoardStatus(id: string, boardStatus: StoredTask["board_status"]) {
  const tasks = await getTasks()
  const next = tasks.map((task) => (task.id === id ? { ...task, board_status: boardStatus } : task))
  await writeJsonFile("tasks.json", next)
  return next.find((task) => task.id === id) ?? null
}

export async function getIncidents(): Promise<StoredIncident[]> {
  const incidents = await readJsonFile<StoredIncident[]>("incidents.json", [])
  let changed = false

  const normalized = incidents.map((incident) => {
    if (incident.id) return incident
    changed = true
    return {
      ...incident,
      id: createId("incident"),
    }
  })

  if (changed) {
    await writeJsonFile("incidents.json", normalized)
  }

  return normalized
}

export async function addIncident(input: Omit<StoredIncident, "id">) {
  const incidents = await getIncidents()
  const incident: StoredIncident = {
    id: createId("incident"),
    status: "new",
    priority: "high",
    created_at: nowIso(),
    board_status: "new",
    ...input,
  }
  const next = [incident, ...incidents]
  await writeJsonFile("incidents.json", next)
  return incident
}

export async function updateIncidentBoardStatus(id: string, boardStatus: StoredIncident["board_status"]) {
  const incidents = await getIncidents()
  const next = incidents.map((incident) => (incident.id === id ? { ...incident, board_status: boardStatus } : incident))
  await writeJsonFile("incidents.json", next)
  return next.find((incident) => incident.id === id) ?? null
}

export async function getSubstitutions(): Promise<StoredSubstitution[]> {
  const substitutions = await readJsonFile<StoredSubstitution[]>("substitutions.json", [])
  let changed = false

  const normalized = substitutions.map((substitution) => {
    if (substitution.id) return substitution
    changed = true
    return {
      ...substitution,
      id: createId("substitution"),
    }
  })

  if (changed) {
    await writeJsonFile("substitutions.json", normalized)
  }

  return normalized
}

export async function updateSubstitutionBoardStatus(id: string, boardStatus: StoredSubstitution["board_status"]) {
  const substitutions = await getSubstitutions()
  const next = substitutions.map((substitution) =>
    substitution.id === id ? { ...substitution, board_status: boardStatus } : substitution,
  )
  await writeJsonFile("substitutions.json", next)
  return next.find((substitution) => substitution.id === id) ?? null
}

export async function getDocumentDraft(fallback: DocumentDraft): Promise<DocumentDraft> {
  return readJsonFile<DocumentDraft>("document_draft.json", fallback)
}

export async function saveDocumentDraft(draft: DocumentDraft) {
  const nextDraft: DocumentDraft = {
    ...draft,
    updatedAt: nowIso(),
  }
  await writeJsonFile("document_draft.json", nextDraft)
  return nextDraft
}
