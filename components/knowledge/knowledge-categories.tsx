"use client"

import { FileText, Users, Calendar, Shield, BookOpen, Settings, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  {
    id: 1,
    name: "Правила школы",
    icon: FileText,
    count: 24,
    color: "primary",
  },
  {
    id: 2,
    name: "Работа с учениками",
    icon: Users,
    count: 18,
    color: "accent",
  },
  {
    id: 3,
    name: "Расписание",
    icon: Calendar,
    count: 12,
    color: "success",
  },
  {
    id: 4,
    name: "Безопасность",
    icon: Shield,
    count: 15,
    color: "warning",
  },
  {
    id: 5,
    name: "Методические материалы",
    icon: BookOpen,
    count: 45,
    color: "primary",
  },
  {
    id: 6,
    name: "Администрирование",
    icon: Settings,
    count: 8,
    color: "muted",
  },
]

const colorStyles = {
  primary: "bg-primary/20 text-primary",
  accent: "bg-accent/20 text-accent",
  success: "bg-success/20 text-success",
  warning: "bg-warning/20 text-warning",
  muted: "bg-muted text-muted-foreground",
}

export function KnowledgeCategories() {
  return (
    <div className="glass-card glow-border rounded-xl p-5">
      <h3 className="font-semibold text-foreground mb-4">Категории</h3>
      <div className="space-y-2">
        {categories.map((category) => {
          const style = colorStyles[category.color as keyof typeof colorStyles]
          return (
            <button
              key={category.id}
              className="flex w-full items-center gap-3 rounded-lg border border-glass-border bg-secondary/20 p-3 text-left transition-all hover:border-primary/30 hover:bg-secondary/40"
            >
              <div className={cn("rounded-lg p-2", style)}>
                <category.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{category.name}</p>
                <p className="text-xs text-muted-foreground">{category.count} статей</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
          )
        })}
      </div>
    </div>
  )
}
