"use client"

import { Clock, MessageCircle } from "lucide-react"

const questions = [
  {
    id: 1,
    question: "Как оформить замену учителя?",
    time: "10 мин назад",
    views: 5,
  },
  {
    id: 2,
    question: "Процедура при травме ученика",
    time: "1 час назад",
    views: 12,
  },
  {
    id: 3,
    question: "Как связаться с родителями?",
    time: "2 часа назад",
    views: 8,
  },
  {
    id: 4,
    question: "Правила проведения олимпиад",
    time: "3 часа назад",
    views: 15,
  },
]

export function RecentQuestions() {
  return (
    <div className="glass-card glow-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-foreground">Частые вопросы</h3>
      </div>
      <div className="space-y-3">
        {questions.map((q) => (
          <button
            key={q.id}
            className="w-full text-left rounded-lg border border-glass-border bg-secondary/20 p-3 transition-all hover:border-primary/30 hover:bg-secondary/40"
          >
            <p className="text-sm font-medium text-foreground line-clamp-2">
              {q.question}
            </p>
            <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {q.time}
              </span>
              <span>{q.views} просмотров</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
