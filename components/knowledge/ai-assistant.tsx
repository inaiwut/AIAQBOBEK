"use client"

import { useState } from "react"
import { Sparkles, Send, User, Bot, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: string
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Здравствуйте! Я AI-ассистент школы Aqbobek. Я могу помочь вам с вопросами о школьных правилах, процедурах, расписании и многом другом. Чем могу помочь?",
    timestamp: "09:00",
  },
  {
    id: 2,
    role: "user",
    content: "Как оформить замену учителя?",
    timestamp: "09:05",
  },
  {
    id: 3,
    role: "assistant",
    content: `Для оформления замены учителя следуйте этим шагам:

1. **Перейдите в раздел "Расписание"** в боковом меню
2. **Проверьте AI-рекомендации** — система автоматически предложит подходящих кандидатов
3. **Подтвердите замену** нажав на галочку рядом с рекомендацией
4. **Уведомите замещающего учителя** — система отправит автоматическое уведомление

Если подходящей замены нет, вы можете:
- Объединить классы на один урок
- Перенести урок на другое время
- Обратиться к завучу для ручного назначения

Нужна дополнительная помощь по этой теме?`,
    timestamp: "09:05",
  },
]

const suggestedQuestions = [
  "Как создать новый инцидент?",
  "Правила оформления больничного",
  "Как связаться с родителями?",
  "Процедура проведения собрания",
]

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
      timestamp: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: "Спасибо за ваш вопрос! Я обрабатываю запрос и скоро предоставлю вам полную информацию. Для демонстрации: это симулированный ответ AI-ассистента.",
        timestamp: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleSuggestedQuestion = (question: string) => {
    setInput(question)
  }

  return (
    <div className="glass-card glow-border rounded-xl flex flex-col h-[600px]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-glass-border p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">AI Ассистент</h2>
          <p className="text-sm text-muted-foreground">Задайте вопрос о школьных процедурах</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm text-muted-foreground">Онлайн</span>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg",
                  message.role === "assistant"
                    ? "bg-primary/20 text-primary"
                    : "bg-accent/20 text-accent"
                )}
              >
                {message.role === "assistant" ? (
                  <Bot className="h-4 w-4" />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </div>
              <div
                className={cn(
                  "max-w-[80%] rounded-xl px-4 py-3",
                  message.role === "assistant"
                    ? "bg-secondary/50 text-foreground"
                    : "bg-primary/20 text-foreground"
                )}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-xl bg-secondary/50 px-4 py-3">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Suggested Questions */}
      <div className="border-t border-glass-border px-4 py-3">
        <p className="mb-2 text-xs text-muted-foreground">Популярные вопросы:</p>
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((question) => (
            <Button
              key={question}
              variant="outline"
              size="sm"
              className="h-7 text-xs border-glass-border hover:bg-primary/20 hover:text-primary"
              onClick={() => handleSuggestedQuestion(question)}
            >
              {question}
            </Button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-glass-border p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Введите ваш вопрос..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="bg-secondary/50 border-glass-border"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-primary hover:bg-primary/80"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
