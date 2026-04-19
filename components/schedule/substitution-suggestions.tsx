"use client"

import { Sparkles, Check, X, ArrowRight } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const suggestions = [
  {
    id: 1,
    originalTeacher: "Иванова М.А.",
    subject: "Математика",
    class: "9А",
    lesson: "3 урок (10:30)",
    suggestedTeacher: "Козлова Н.П.",
    suggestedInitials: "КН",
    confidence: 95,
    reason: "Свободное окно, ведёт тот же предмет",
  },
  {
    id: 2,
    originalTeacher: "Петров А.С.",
    subject: "Физика",
    class: "10Б",
    lesson: "4 урок (11:30)",
    suggestedTeacher: "Николаев В.И.",
    suggestedInitials: "НВ",
    confidence: 88,
    reason: "Смежный предмет, опыт замен",
  },
  {
    id: 3,
    originalTeacher: "Сидорова Е.В.",
    subject: "Химия",
    class: "11А",
    lesson: "2 урок (09:30)",
    suggestedTeacher: "Федорова А.К.",
    suggestedInitials: "ФА",
    confidence: 82,
    reason: "Свободное окно, сертификация",
  },
]

export function SubstitutionSuggestions() {
  return (
    <div className="glass-card glow-border rounded-xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
          <Sparkles className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">AI Рекомендации замен</h2>
          <p className="text-sm text-muted-foreground">Автоматический подбор</p>
        </div>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="rounded-lg border border-glass-border bg-secondary/20 p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{suggestion.originalTeacher}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span className="font-medium text-foreground">{suggestion.suggestedTeacher}</span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <span className="font-medium text-primary">{suggestion.subject}</span>
                  <span className="text-muted-foreground">|</span>
                  <span className="text-sm text-muted-foreground">{suggestion.class}</span>
                  <span className="text-muted-foreground">|</span>
                  <span className="text-sm text-muted-foreground">{suggestion.lesson}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{suggestion.reason}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div
                  className={cn(
                    "rounded-full px-3 py-1 text-sm font-medium",
                    suggestion.confidence >= 90
                      ? "bg-success/20 text-success"
                      : suggestion.confidence >= 80
                      ? "bg-primary/20 text-primary"
                      : "bg-warning/20 text-warning"
                  )}
                >
                  {suggestion.confidence}%
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-success/20 hover:text-success">
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-destructive/20 hover:text-destructive">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
