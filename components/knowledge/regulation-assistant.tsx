"use client"

import { useMemo, useState } from "react"
import { ExternalLink, SendHorizonal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type RegulationAssistantItem = {
  code: string
  title: string
  summary: string
  digest?: string[]
  sample_uses?: string[]
  source_url?: string
}

type RegulationAssistantProps = {
  regulations: RegulationAssistantItem[]
}

export function RegulationAssistant({ regulations }: RegulationAssistantProps) {
  const [query, setQuery] = useState("Подготовь внутренний приказ по школьному хакатону")

  const results = useMemo(() => {
    const normalized = query.toLowerCase()
    const tokens = normalized.split(/\s+/).filter(Boolean)

    return regulations
      .map((regulation) => {
        const haystack = `${regulation.code} ${regulation.title} ${regulation.summary} ${(regulation.digest || []).join(" ")} ${(regulation.sample_uses || []).join(" ")}`.toLowerCase()
        const score = tokens.reduce((sum, token) => sum + (haystack.includes(token) ? 1 : 0), 0)
        return { regulation, score }
      })
      .sort((left, right) => right.score - left.score)
      .map((item) => item.regulation)
  }, [query, regulations])

  const topResult = results[0]

  return (
    <div className="space-y-6">
      <Card className="glass-card glow-border border-glass-border">
        <CardHeader>
          <CardTitle>AI-поиск по приказам</CardTitle>
          <CardDescription>
            Локальный MVP-поиск по RAG-справочнику: помогает быстро найти релевантный приказ и его digest.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например: санитарные правила, внутренний приказ, питание, хакатон"
              className="border-glass-border bg-secondary/40"
            />
            <Button className="gap-2 bg-primary/20 text-primary hover:bg-primary/30">
              <SendHorizonal className="h-4 w-4" />
              Найти
            </Button>
          </div>

          {topResult && (
            <div className="rounded-2xl border border-primary/20 bg-primary/10 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-primary/30 bg-transparent text-primary">Приказ №{topResult.code}</Badge>
                <span className="text-sm text-muted-foreground">Лучшее совпадение по запросу</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{topResult.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{topResult.summary}</p>
              {!!topResult.digest?.length && (
                <div className="mt-4 space-y-2">
                  {topResult.digest.slice(0, 3).map((point) => (
                    <div key={point} className="rounded-xl border border-glass-border bg-secondary/30 px-4 py-3 text-sm text-muted-foreground">
                      {point}
                    </div>
                  ))}
                </div>
              )}
              {topResult.source_url && (
                <a
                  href={topResult.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  Открыть источник <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {results.slice(0, 3).map((regulation) => (
          <Card key={regulation.code} className="glass-card border-glass-border">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium text-foreground">Приказ №{regulation.code}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{regulation.title}</div>
                </div>
                <Badge className="border-glass-border bg-secondary/30 text-muted-foreground">
                  {(regulation.sample_uses || []).length} use-cases
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
