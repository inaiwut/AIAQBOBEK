"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bot, CalendarRange, LayoutDashboard, Menu, Settings, Sparkles, Users, Wrench } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Обзор", href: "/", icon: LayoutDashboard },
  { name: "Умное расписание", href: "/schedule", icon: CalendarRange },
  { name: "ИИ-Ассистент", href: "/knowledge", icon: Bot },
  { name: "Персонал", href: "/staff", icon: Users },
  { name: "Задачи (WhatsApp)", href: "/incidents", icon: Sparkles },
  { name: "Настройки", href: "/settings", icon: Settings },
]

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 px-6 pt-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_12px_28px_rgba(79,70,229,0.28)] hover-lift">
        <Wrench className="h-5 w-5" />
      </div>
      <span className="text-[20px] font-bold tracking-tight text-foreground">Школа.Управление</span>
    </Link>
  )
}

function NavMenu({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname()

  return (
    <nav className={cn("mt-8 space-y-1", mobile ? "px-4 pb-6" : "px-0")}>
      {navigation.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "mx-4 flex h-12 items-center gap-3 rounded-xl px-4 text-[15px] font-medium transition-all duration-200",
              isActive
                ? "bg-primary text-primary-foreground shadow-[0_12px_30px_rgba(79,70,229,0.24)]"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800 hover:translate-x-1",
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <span>{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}

function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] border-r border-border bg-white p-0">
        <Brand />
        <NavMenu mobile />
      </SheetContent>
    </Sheet>
  )
}

function Header() {
  return (
    <header className="app-surface sticky top-0 z-20 flex h-[72px] items-center justify-between rounded-[24px] px-5 lg:px-8">
      <div className="flex w-16 items-center lg:hidden">
        <MobileSidebar />
      </div>

      <div className="hidden flex-1 justify-center lg:flex">
        <div className="relative w-[400px]">
          <Input
            placeholder="Поиск по учителям или кабинетам..."
            className="h-10 rounded-full border-border bg-white pl-4 text-[14px] text-slate-800 placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <Avatar className="h-10 w-10 border border-border">
          <AvatarFallback className="bg-indigo-50 text-primary">A</AvatarFallback>
        </Avatar>
        <div className="text-right">
          <div className="text-[14px] font-medium text-foreground">Администратор</div>
          <div className="text-xs text-slate-500">Director workspace</div>
        </div>
      </div>
    </header>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="animated-orb left-[14%] top-[6%] h-56 w-56 bg-indigo-200/60" />
        <div className="animated-orb right-[10%] top-[18%] h-44 w-44 bg-sky-200/60 [animation-delay:1.2s]" />
        <div className="animated-orb bottom-[12%] right-[24%] h-52 w-52 bg-violet-200/50 [animation-delay:2.1s]" />
      </div>

      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[280px] border-r border-border bg-white/92 backdrop-blur-xl lg:block">
        <Brand />
        <NavMenu />
      </aside>

      <div className="lg:pl-[280px]">
        <div className="p-4 lg:p-8">
          <Header />
          <main className="section-enter pt-8">{children}</main>
        </div>
      </div>
    </div>
  )
}
