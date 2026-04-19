import "server-only"

import { cache } from "react"
import { unstable_noStore as noStore } from "next/cache"
import { promises as fs } from "fs"
import path from "path"
import {
  getDocumentDraft,
  getIncidents,
  getSubstitutions,
  getTasks,
  type DocumentDraft,
} from "@/lib/project-store"

type AttendanceReport = {
  class: string
  present: number
  absent: number
  message_text?: string
  updated_at?: string
}

type Incident = {
  id?: string
  text: string
  type?: string
  status?: string
  action?: string
  assigned_to?: string
  priority?: string
  created_at?: string
  board_status?: "new" | "in_progress" | "review" | "done"
}

type Task = {
  id?: string
  title: string
  assignee: string
  deadline?: string
  status?: string
  priority?: string
  source?: string
  board_status?: "new" | "in_progress" | "review" | "done"
}

type Substitution = {
  id?: string
  day: string
  time: string
  lesson: number
  class: string
  subject: string
  room?: string
  absent_teacher?: string | null
  substitute_teacher?: string | null
  reason?: string[]
  status?: string
  board_status?: "new" | "in_progress" | "review" | "done"
}

type Teacher = {
  teacher_name: string
  subjects: string[]
  weekly_load: number
  status: string
  classes?: string[]
}

type StaffMember = {
  id: string
  name: string
  role: string
  department?: string
  type?: string
  skills?: string[]
  default_plan?: Record<string, Array<{ time: string; title: string; type: string }>>
}

type ScheduleSlot = {
  day: string
  time: string
  lesson: number
  class: string
  subject_teacher: string
  room?: string
}

type Regulation = {
  code: string
  title: string
  summary: string
  digest?: string[]
  sample_uses?: string[]
  source_url?: string
}

type RoomRecord = {
  room: string
  floor?: string | null
  capacity?: number | null
  assigned_class?: string | null
  manager?: string | null
  description?: string | null
}

type DayRoutineItem = {
  lesson?: string | null
  entry: string
  type: "lesson" | "break"
}

export type AttendanceClassRow = {
  className: string
  enrolled: number
  present: number
  absent: number
  meals: number
  coverage: number
  updatedAt: string
  message: string
  status: "reported" | "missing"
}

export type StaffCard = {
  id: string
  name: string
  initials: string
  role: string
  subject: string
  email: string
  phone: string
  workload: number
  hoursPerWeek: number
  status: "available" | "busy" | "absent"
  classes: string[]
  skills: string[]
}

export type ScheduleConflict = {
  type: "room_conflict" | "teacher_conflict" | "class_conflict"
  title: string
  day: string
  lesson: number
  resource: string
  items: ScheduleSlot[]
}

export type TeacherInsight = {
  teacherName: string
  totalLessons: number
  maxDailyLessons: number
  longestStreak: number
  rooms: string[]
  status: "hot" | "busy" | "normal"
}

export type DashboardAlert = {
  title: string
  description: string
  tone: "critical" | "warning" | "info" | "success"
}

export type DashboardRecommendation = {
  title: string
  description: string
}

export type UpcomingEvent = {
  title: string
  time: string
  category: string
  emphasis?: "warning" | "normal"
}

type DashboardData = {
  schoolName: string
  classNames: string[]
  defaultDay: string
  totalStudents: number
  attendance: {
    reports: AttendanceReport[]
    summary: {
      present: number
      absent: number
      meals: number
      missingClasses: string[]
      coverageRatio: number
    }
    classes: AttendanceClassRow[]
  }
  tasks: Task[]
  incidents: Incident[]
  substitutions: Substitution[]
  teachers: Teacher[]
  staffDirectory: StaffMember[]
  regulations: Regulation[]
  rooms: RoomRecord[]
  dayRoutine: DayRoutineItem[]
  schedule: ScheduleSlot[]
  dailySchedule: ScheduleSlot[]
  teacherInsights: TeacherInsight[]
  scheduleConflicts: ScheduleConflict[]
  dashboardAlerts: DashboardAlert[]
  recommendations: DashboardRecommendation[]
  upcomingEvents: UpcomingEvent[]
  attendanceByClassChart: Array<{ className: string; present: number; absent: number }>
  documentDraft: DocumentDraft
  staffBuckets: {
    teachers: StaffCard[]
    admin: StaffCard[]
    support: StaffCard[]
  }
}

const DATA_DIR = path.join(process.cwd(), "data")
const DAY_ORDER = ["Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі"]

async function readJson<T>(filename: string): Promise<T> {
  const filePath = path.join(DATA_DIR, filename)
  const raw = await fs.readFile(filePath, "utf-8")
  return JSON.parse(raw) as T
}

function normalizeText(value: string | undefined | null): string {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function initialsFromName(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function phoneFromId(id: string): string {
  const seed = Array.from(id).reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const tail = String(seed).padStart(8, "0").slice(0, 8)
  return `+7 7${tail.slice(0, 2)} ${tail.slice(2, 5)} ${tail.slice(5, 7)} ${tail.slice(7, 8)}0`
}

function emailFromName(name: string, domain = "aqbobek.kz"): string {
  const base = normalizeText(name)
    .replace(/\s+/g, ".")
    .replace(/[^a-zа-я0-9.]/gi, "")
  return `${base || "staff"}@${domain}`
}

function teacherSignatures(teachers: Teacher[]) {
  return teachers.flatMap((teacher) => {
    const fullName = teacher.teacher_name.trim()
    if (!fullName) return []
    const surname = fullName.split(/\s+/)[0]
    return [
      { signature: normalizeText(fullName), fullName },
      { signature: normalizeText(surname), fullName },
    ]
  })
}

function extractTeacherNames(subjectTeacher: string, teachers: Teacher[]) {
  const normalizedSlot = normalizeText(subjectTeacher)
  const matches: string[] = []

  for (const item of teacherSignatures(teachers)) {
    if (item.signature && normalizedSlot.includes(item.signature) && !matches.includes(item.fullName)) {
      matches.push(item.fullName)
    }
  }

  return matches
}

function buildAttendanceClassRows(
  classNames: string[],
  classSizes: Record<string, number>,
  reports: AttendanceReport[],
): AttendanceClassRow[] {
  const reportMap = new Map(reports.map((report) => [report.class, report]))

  return classNames.map((className) => {
    const report = reportMap.get(className)
    const enrolled = classSizes[className] ?? (report ? report.present + report.absent : 0)
    const present = report?.present ?? 0
    const absent = report?.absent ?? Math.max(enrolled - present, 0)

    return {
      className,
      enrolled,
      present,
      absent,
      meals: present,
      coverage: enrolled > 0 ? Math.round((present / enrolled) * 100) : 0,
      updatedAt: report?.updated_at ?? "Нет отчета",
      message: report?.message_text ?? "Класс еще не отправил attendance в чат",
      status: report ? "reported" : "missing",
    }
  })
}

function buildTeacherInsights(schedule: ScheduleSlot[], teachers: Teacher[], day?: string): TeacherInsight[] {
  const teacherDays = new Map<string, Map<string, number[]>>()
  const teacherRooms = new Map<string, Set<string>>()

  for (const slot of schedule) {
    if (day && slot.day !== day) continue
    const matchedTeachers = extractTeacherNames(slot.subject_teacher, teachers)

    for (const teacherName of matchedTeachers) {
      const byDay = teacherDays.get(teacherName) ?? new Map<string, number[]>()
      const lessons = byDay.get(slot.day) ?? []
      lessons.push(slot.lesson)
      byDay.set(slot.day, lessons)
      teacherDays.set(teacherName, byDay)

      const rooms = teacherRooms.get(teacherName) ?? new Set<string>()
      if (slot.room) rooms.add(slot.room)
      teacherRooms.set(teacherName, rooms)
    }
  }

  const insights: TeacherInsight[] = []

  for (const [teacherName, byDay] of teacherDays.entries()) {
    const dailyCounts = Array.from(byDay.values()).map((lessons) => new Set(lessons).size)
    const totalLessons = dailyCounts.reduce((sum, count) => sum + count, 0)
    const maxDailyLessons = Math.max(0, ...dailyCounts)
    let longestStreak = 0

    for (const lessons of byDay.values()) {
      const sorted = [...new Set(lessons)].sort((left, right) => left - right)
      let currentStreak = 0
      let previousLesson = -100

      for (const lesson of sorted) {
        currentStreak = lesson === previousLesson + 1 ? currentStreak + 1 : 1
        previousLesson = lesson
        longestStreak = Math.max(longestStreak, currentStreak)
      }
    }

    const status =
      maxDailyLessons >= 6 || longestStreak >= 5
        ? "hot"
        : maxDailyLessons >= 4
          ? "busy"
          : "normal"

    insights.push({
      teacherName,
      totalLessons,
      maxDailyLessons,
      longestStreak,
      rooms: Array.from(teacherRooms.get(teacherName) ?? []).sort(),
      status,
    })
  }

  return insights.sort((left, right) => {
    const statusOrder = { hot: 0, busy: 1, normal: 2 }
    return (
      statusOrder[left.status] - statusOrder[right.status] ||
      right.maxDailyLessons - left.maxDailyLessons ||
      right.totalLessons - left.totalLessons
    )
  })
}

function buildScheduleConflicts(schedule: ScheduleSlot[], teachers: Teacher[], day?: string): ScheduleConflict[] {
  const roomBuckets = new Map<string, ScheduleSlot[]>()
  const teacherBuckets = new Map<string, ScheduleSlot[]>()
  const classBuckets = new Map<string, ScheduleSlot[]>()

  for (const slot of schedule) {
    if (day && slot.day !== day) continue
    const baseKey = `${slot.day}::${slot.lesson}`

    if (slot.room) {
      const roomKey = `${baseKey}::room::${slot.room}`
      roomBuckets.set(roomKey, [...(roomBuckets.get(roomKey) ?? []), slot])
    }

    const classKey = `${baseKey}::class::${slot.class}`
    classBuckets.set(classKey, [...(classBuckets.get(classKey) ?? []), slot])

    for (const teacherName of extractTeacherNames(slot.subject_teacher, teachers)) {
      const teacherKey = `${baseKey}::teacher::${teacherName}`
      teacherBuckets.set(teacherKey, [...(teacherBuckets.get(teacherKey) ?? []), slot])
    }
  }

  const conflicts: ScheduleConflict[] = []

  const pushConflicts = (
    buckets: Map<string, ScheduleSlot[]>,
    type: ScheduleConflict["type"],
    title: string,
  ) => {
    for (const [key, items] of buckets.entries()) {
      if (items.length <= 1) continue
      const [dayValue, lessonValue, , resource] = key.split("::")
      conflicts.push({
        type,
        title,
        day: dayValue,
        lesson: Number(lessonValue),
        resource,
        items,
      })
    }
  }

  pushConflicts(roomBuckets, "room_conflict", "Конфликт кабинета")
  pushConflicts(teacherBuckets, "teacher_conflict", "Конфликт учителя")
  pushConflicts(classBuckets, "class_conflict", "Два занятия у одного класса")

  return conflicts
}

function buildAlerts(
  attendanceRows: AttendanceClassRow[],
  substitutions: Substitution[],
  conflicts: ScheduleConflict[],
  insights: TeacherInsight[],
): DashboardAlert[] {
  const alerts: DashboardAlert[] = []
  const missingClasses = attendanceRows.filter((item) => item.status === "missing").map((item) => item.className)
  const rejectedSubstitutions = substitutions.filter((item) => item.status === "rejected" || item.status === "unresolved")
  const overloadedTeacher = insights.find((item) => item.status === "hot")

  if (missingClasses.length) {
    alerts.push({
      title: "Не все классы сдали attendance",
      description: `Нет отчетов по классам: ${missingClasses.join(", ")}.`,
      tone: "warning",
    })
  }

  if (rejectedSubstitutions.length) {
    alerts.push({
      title: "Есть проблемные замены",
      description: `${rejectedSubstitutions.length} слот(ов) пока без нормального решения по замене.`,
      tone: "critical",
    })
  }

  if (conflicts.length) {
    alerts.push({
      title: "Обнаружены конфликты в сетке",
      description: `Система нашла ${conflicts.length} конфликт(ов) в расписании.`,
      tone: "critical",
    })
  }

  if (overloadedTeacher) {
    alerts.push({
      title: "Перегрузка преподавателя",
      description: `${overloadedTeacher.teacherName} ведет длинную подряд идущую серию уроков.`,
      tone: "warning",
    })
  }

  if (!alerts.length) {
    alerts.push({
      title: "Ситуация стабильная",
      description: "Критичных рисков по посещаемости и сетке на сегодня не обнаружено.",
      tone: "success",
    })
  }

  return alerts
}

function buildRecommendations(
  attendanceRows: AttendanceClassRow[],
  substitutions: Substitution[],
  conflicts: ScheduleConflict[],
  insights: TeacherInsight[],
): DashboardRecommendation[] {
  const recommendations: DashboardRecommendation[] = []
  const missingCount = attendanceRows.filter((item) => item.status === "missing").length
  const busyTeachers = insights.filter((item) => item.status !== "normal")

  if (missingCount) {
    recommendations.push({
      title: "Автодожим attendance до 09:00",
      description: `Настройте напоминание для ${missingCount} классов, которые не прислали сводку вовремя.`,
    })
  }

  if (substitutions.some((item) => item.status === "rejected" || item.status === "unresolved")) {
    recommendations.push({
      title: "Подготовить fallback по заменам",
      description: "Добавьте резервных педагогов и административный cover для аварийных замен.",
    })
  }

  if (conflicts.length) {
    recommendations.push({
      title: "Проверить узкие кабинеты",
      description: "Стоит зафиксировать конфликтные кабинеты и зарезервировать альтернативные аудитории.",
    })
  }

  if (busyTeachers.length) {
    recommendations.push({
      title: "Перераспределить нагрузку",
      description: `У ${busyTeachers.length} сотрудника(ов) видна повышенная плотность уроков без длинных окон.`,
    })
  }

  if (!recommendations.length) {
    recommendations.push({
      title: "Держать текущий ритм",
      description: "Можно сосредоточиться на task-management и бюрократическом copilot без срочных правок сетки.",
    })
  }

  return recommendations.slice(0, 4)
}

function buildUpcomingEvents(
  substitutions: Substitution[],
  tasks: Task[],
  staffDirectory: StaffMember[],
  defaultDay: string,
): UpcomingEvent[] {
  const events: UpcomingEvent[] = []

  for (const member of staffDirectory.slice(0, 3)) {
    const plan = member.default_plan?.[defaultDay] ?? []
    for (const item of plan.slice(0, 2)) {
      events.push({
        title: `${member.role}: ${item.title}`,
        time: item.time,
        category: item.type,
      })
    }
  }

  for (const substitution of substitutions.slice(0, 3)) {
    events.push({
      title: `Замена ${substitution.class}: ${substitution.subject}`,
      time: `${substitution.day}, ${substitution.time}`,
      category: substitution.status ?? "proposed",
      emphasis: substitution.status === "rejected" || substitution.status === "unresolved" ? "warning" : "normal",
    })
  }

  for (const task of tasks.slice(0, 3)) {
    events.push({
      title: `${task.assignee}: ${task.title}`,
      time: task.deadline || "Без срока",
      category: task.priority || "normal",
      emphasis: task.priority === "high" || task.priority === "critical" ? "warning" : "normal",
    })
  }

  return events.slice(0, 8)
}

function buildTeacherCards(teachers: Teacher[], insights: TeacherInsight[]): StaffCard[] {
  return teachers
    .map((teacher) => {
      const insight = insights.find((item) => item.teacherName === teacher.teacher_name)
      const workload = Math.min(100, Math.round((teacher.weekly_load / 24) * 100))
      const status: StaffCard["status"] =
        teacher.status !== "active"
          ? "absent"
          : workload >= 85 || insight?.status === "hot"
            ? "busy"
            : "available"

      return {
        id: teacher.teacher_name,
        name: teacher.teacher_name,
        initials: initialsFromName(teacher.teacher_name),
        role: "Педагог",
        subject: teacher.subjects.join(", "),
        email: emailFromName(teacher.teacher_name),
        phone: phoneFromId(teacher.teacher_name),
        workload,
        hoursPerWeek: teacher.weekly_load,
        status,
        classes: teacher.classes ?? [],
        skills: teacher.subjects,
      }
    })
    .sort((left, right) => right.hoursPerWeek - left.hoursPerWeek)
}

function buildStaffCards(staff: StaffMember[]): { admin: StaffCard[]; support: StaffCard[] } {
  const admin: StaffCard[] = []
  const support: StaffCard[] = []

  for (const person of staff) {
    const weeklyPlanCount = Object.values(person.default_plan ?? {}).flat().length
    const card: StaffCard = {
      id: person.id,
      name: person.name,
      initials: initialsFromName(person.name),
      role: person.role,
      subject: person.department ?? "-",
      email: emailFromName(person.name),
      phone: phoneFromId(person.id),
      workload: Math.min(100, weeklyPlanCount * 10 + 30),
      hoursPerWeek: weeklyPlanCount,
      status: weeklyPlanCount >= 6 ? "busy" : "available",
      classes: [],
      skills: person.skills ?? [],
    }

    if ((person.type ?? "").toLowerCase() === "admin" || /директор|завуч/i.test(person.role)) {
      admin.push(card)
    } else {
      support.push(card)
    }
  }

  return { admin, support }
}

export const getDashboardData = cache(async (): Promise<DashboardData> => {
  noStore()

  const [
    attendanceReports,
    classSizes,
    incidents,
    tasks,
    substitutions,
    teachers,
    staffDirectory,
    regulations,
    rooms,
    dayRoutine,
    schedule,
    documentDraft,
  ] = await Promise.all([
    readJson<AttendanceReport[]>("attendance_reports.json"),
    readJson<Record<string, number>>("class_sizes.json"),
    getIncidents() as Promise<Incident[]>,
    getTasks() as Promise<Task[]>,
    getSubstitutions() as Promise<Substitution[]>,
    readJson<Teacher[]>("teachers.json"),
    readJson<StaffMember[]>("staff_directory.json"),
    readJson<Regulation[]>("regulations.json"),
    readJson<RoomRecord[]>("room_catalog.json"),
    readJson<DayRoutineItem[]>("day_routine.json"),
    readJson<ScheduleSlot[]>("master_schedule.json"),
    getDocumentDraft({
      title: "Приказ",
      paragraphs: [],
      updatedAt: new Date(0).toISOString(),
    }),
  ])

  const classNames = Object.keys(classSizes).sort((left, right) => {
    const [leftGrade, leftLetter] = [Number.parseInt(left, 10), left.replace(/\d+/g, "")]
    const [rightGrade, rightLetter] = [Number.parseInt(right, 10), right.replace(/\d+/g, "")]
    return leftGrade - rightGrade || leftLetter.localeCompare(rightLetter)
  })

  const defaultDay = DAY_ORDER.find((day) => schedule.some((slot) => slot.day === day)) ?? schedule[0]?.day ?? "Дүйсенбі"
  const attendanceClasses = buildAttendanceClassRows(classNames, classSizes, attendanceReports)
  const attendanceSummary = {
    present: attendanceClasses.reduce((sum, item) => sum + item.present, 0),
    absent: attendanceClasses.reduce((sum, item) => sum + item.absent, 0),
    meals: attendanceClasses.reduce((sum, item) => sum + item.meals, 0),
    missingClasses: attendanceClasses.filter((item) => item.status === "missing").map((item) => item.className),
    coverageRatio: classNames.length
      ? Number(
          (
            attendanceClasses.filter((item) => item.status === "reported").length /
            classNames.length
          ).toFixed(2),
        )
      : 0,
  }

  const dailySchedule = schedule.filter((slot) => slot.day === defaultDay)
  const teacherInsights = buildTeacherInsights(schedule, teachers)
  const scheduleConflicts = buildScheduleConflicts(schedule, teachers, defaultDay)
  const alerts = buildAlerts(attendanceClasses, substitutions, scheduleConflicts, teacherInsights)
  const recommendations = buildRecommendations(attendanceClasses, substitutions, scheduleConflicts, teacherInsights)
  const upcomingEvents = buildUpcomingEvents(substitutions, tasks, staffDirectory, defaultDay)
  const teacherCards = buildTeacherCards(teachers, teacherInsights)
  const staffCards = buildStaffCards(staffDirectory)
  const draftParagraphs =
    documentDraft.paragraphs.length > 0
      ? documentDraft.paragraphs
      : [
          "О проведении школьного хакатона AIS Hack 3.0 на базе образовательного комплекса «Aqbobek».",
          `Во исполнение внутренних задач школы и с учетом практики формализации управленческих актов по приказу №${regulations.find((item) => item.code === "110")?.code ?? "110"}, утвердить проведение хакатона в период следующей учебной недели.`,
          "Назначить ответственными за организацию мероприятия заместителя директора по учебной работе, завхоза и координатора технической инфраструктуры. Ответственным подготовить площадки, бейджи, питьевую воду и маршрут участников.",
          regulations.find((item) => item.code === "110")?.digest?.[0] || "Контроль исполнения настоящего приказа оставляю за собой.",
        ]

  return {
    schoolName: "Aqbobek AI Zavuch",
    classNames,
    defaultDay,
    totalStudents: Object.values(classSizes).reduce((sum, count) => sum + count, 0),
    attendance: {
      reports: attendanceReports,
      summary: attendanceSummary,
      classes: attendanceClasses,
    },
    tasks,
    incidents,
    substitutions,
    teachers,
    staffDirectory,
    regulations,
    rooms,
    dayRoutine,
    schedule,
    dailySchedule,
    teacherInsights,
    scheduleConflicts,
    dashboardAlerts: alerts,
    recommendations,
    upcomingEvents,
    attendanceByClassChart: attendanceClasses.map((item) => ({
      className: item.className,
      present: item.present,
      absent: item.absent,
    })),
    documentDraft: {
      title: documentDraft.title || "Приказ",
      paragraphs: draftParagraphs,
      updatedAt: documentDraft.updatedAt,
    },
    staffBuckets: {
      teachers: teacherCards,
      admin: staffCards.admin,
      support: staffCards.support,
    },
  }
})
