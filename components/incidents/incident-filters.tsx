"use client"

import { Search, Filter, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function IncidentFilters() {
  return (
    <div className="glass-card glow-border rounded-xl p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Поиск инцидента..."
              className="pl-9 bg-secondary/50 border-glass-border"
            />
          </div>

          {/* Priority Filter */}
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] bg-secondary/50 border-glass-border">
              <SelectValue placeholder="Приоритет" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">Все</SelectItem>
              <SelectItem value="critical">Критический</SelectItem>
              <SelectItem value="high">Высокий</SelectItem>
              <SelectItem value="medium">Средний</SelectItem>
              <SelectItem value="low">Низкий</SelectItem>
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] bg-secondary/50 border-glass-border">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value="open">Открыт</SelectItem>
              <SelectItem value="in-progress">В работе</SelectItem>
              <SelectItem value="resolved">Решён</SelectItem>
              <SelectItem value="closed">Закрыт</SelectItem>
            </SelectContent>
          </Select>

          {/* Category Filter */}
          <Select defaultValue="all">
            <SelectTrigger className="w-[160px] bg-secondary/50 border-glass-border">
              <SelectValue placeholder="Категория" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">Все категории</SelectItem>
              <SelectItem value="discipline">Дисциплина</SelectItem>
              <SelectItem value="safety">Безопасность</SelectItem>
              <SelectItem value="health">Здоровье</SelectItem>
              <SelectItem value="property">Имущество</SelectItem>
              <SelectItem value="other">Другое</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button className="bg-primary hover:bg-primary/80">
          <Plus className="mr-2 h-4 w-4" />
          Новый инцидент
        </Button>
      </div>
    </div>
  )
}
