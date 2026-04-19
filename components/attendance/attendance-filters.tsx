"use client"

import { Search, Filter, Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AttendanceFilters() {
  return (
    <div className="glass-card glow-border rounded-xl p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Поиск ученика..."
              className="pl-9 bg-secondary/50 border-glass-border"
            />
          </div>

          {/* Class Filter */}
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] bg-secondary/50 border-glass-border">
              <SelectValue placeholder="Класс" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">Все классы</SelectItem>
              <SelectItem value="9a">9А</SelectItem>
              <SelectItem value="9b">9Б</SelectItem>
              <SelectItem value="10a">10А</SelectItem>
              <SelectItem value="10b">10Б</SelectItem>
              <SelectItem value="11a">11А</SelectItem>
              <SelectItem value="11b">11Б</SelectItem>
            </SelectContent>
          </Select>

          {/* Date Filter */}
          <Select defaultValue="today">
            <SelectTrigger className="w-[140px] bg-secondary/50 border-glass-border">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Дата" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="today">Сегодня</SelectItem>
              <SelectItem value="yesterday">Вчера</SelectItem>
              <SelectItem value="week">Эта неделя</SelectItem>
              <SelectItem value="month">Этот месяц</SelectItem>
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select defaultValue="all">
            <SelectTrigger className="w-[160px] bg-secondary/50 border-glass-border">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent className="glass-card">
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value="present">Присутствует</SelectItem>
              <SelectItem value="absent">Отсутствует</SelectItem>
              <SelectItem value="late">Опоздал</SelectItem>
              <SelectItem value="excused">Уважительная</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button variant="outline" className="border-glass-border hover:bg-primary/20 hover:text-primary">
          <Download className="mr-2 h-4 w-4" />
          Экспорт
        </Button>
      </div>
    </div>
  )
}
