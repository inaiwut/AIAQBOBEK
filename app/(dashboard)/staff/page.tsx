import { BookOpen, Mail, Phone } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getDashboardData, type StaffCard } from "@/lib/school-data"
import { cn } from "@/lib/utils"

const statusStyles = {
  available: "border-emerald-200 bg-emerald-50 text-emerald-600",
  busy: "border-orange-200 bg-orange-50 text-orange-600",
  absent: "border-red-200 bg-red-50 text-red-600",
} as const

function StaffSection({ people }: { people: StaffCard[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {people.map((person) => (
        <section key={person.id} className="panel-card rounded-[24px] p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border border-border">
                <AvatarFallback className="bg-indigo-50 text-primary">{person.initials}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium text-slate-800">{person.name}</div>
                <div className="mt-1 text-sm text-slate-500">{person.role}</div>
              </div>
            </div>
            <Badge className={cn("rounded-full border px-3 py-1", statusStyles[person.status])}>
              {person.status}
            </Badge>
          </div>

          <div className="mt-5 space-y-2 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span className="truncate">{person.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>{person.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <BookOpen className="mt-0.5 h-4 w-4" />
              <span className="line-clamp-2">{person.subject || "-"}</span>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Недельная нагрузка</span>
              <span className="font-medium text-slate-800">{person.hoursPerWeek}</span>
            </div>
            <Progress value={person.workload} className="mt-3 h-2.5 bg-slate-200" />
          </div>

          {!!person.classes.length && (
            <div className="mt-5 flex flex-wrap gap-2">
              {person.classes.map((className) => (
                <Badge key={`${person.id}-${className}`} className="rounded-full border-slate-200 bg-slate-50 text-slate-500">
                  {className}
                </Badge>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}

export default async function StaffPage() {
  const data = await getDashboardData()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-title">Персонал</h1>
        <p className="page-subtitle mt-2 max-w-3xl">
          Реестр педагогов, администрации и техперсонала с рабочей нагрузкой и основными ролями.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <section className="panel-card rounded-[24px] p-5">
          <div className="text-sm text-slate-500">Педагоги</div>
          <div className="mt-3 text-[30px] font-bold text-slate-800">{data.staffBuckets.teachers.length}</div>
        </section>
        <section className="panel-card rounded-[24px] p-5">
          <div className="text-sm text-slate-500">Администрация</div>
          <div className="mt-3 text-[30px] font-bold text-slate-800">{data.staffBuckets.admin.length}</div>
        </section>
        <section className="panel-card rounded-[24px] p-5">
          <div className="text-sm text-slate-500">Техперсонал</div>
          <div className="mt-3 text-[30px] font-bold text-slate-800">{data.staffBuckets.support.length}</div>
        </section>
      </div>

      <Tabs defaultValue="teachers" className="space-y-6">
        <TabsList className="h-10 rounded-2xl border border-border bg-white p-1">
          <TabsTrigger value="teachers" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
            Учителя
          </TabsTrigger>
          <TabsTrigger value="admin" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
            Администрация
          </TabsTrigger>
          <TabsTrigger value="support" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white">
            Техперсонал
          </TabsTrigger>
        </TabsList>

        <TabsContent value="teachers">
          <StaffSection people={data.staffBuckets.teachers} />
        </TabsContent>
        <TabsContent value="admin">
          <StaffSection people={data.staffBuckets.admin} />
        </TabsContent>
        <TabsContent value="support">
          <StaffSection people={data.staffBuckets.support} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
