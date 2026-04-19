"use client"

import { Sparkles, Lightbulb, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const recommendations = [
  {
    id: 1,
    title: "Оптимизация расписания",
    description: "AI предлагает перенести уроки физкультуры на утро для повышения концентрации",
    action: "Применить",
  },
  {
    id: 2,
    title: "Профилактика прогулов",
    description: "Связаться с родителями 5 учеников с негативной динамикой посещаемости",
    action: "Подробнее",
  },
  {
    id: 3,
    title: "Распределение нагрузки",
    description: "Рекомендуется перераспределить часы между учителями математики",
    action: "Анализ",
  },
]

export function AIRecommendations() {
  return (
    <div className="glass-card glow-border rounded-xl p-6 h-full">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
          <Lightbulb className="h-5 w-5 text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">AI Рекомендации</h2>
          <p className="text-sm text-muted-foreground">Умные предложения</p>
        </div>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="group rounded-lg border border-glass-border bg-secondary/30 p-4 transition-all duration-200 hover:border-primary/50"
          >
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="font-medium text-foreground">{rec.title}</h3>
            </div>
            <p className="mb-3 text-sm text-muted-foreground">{rec.description}</p>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-3 text-primary hover:bg-primary/20 hover:text-primary"
            >
              {rec.action}
              <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
