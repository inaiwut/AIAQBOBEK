"use client"

import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function StaffFilters() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Поиск сотрудника..."
          className="w-full sm:w-64 pl-9 bg-secondary/50 border-glass-border"
        />
      </div>

      {/* Status Filter */}
      <Select defaultValue="all">
        <SelectTrigger className="w-[140px] bg-secondary/50 border-glass-border">
          <Filter className="mr-2 h-4 w-4" />
          <SelectValue placeholder="Статус" />
        </SelectTrigger>
        <SelectContent className="glass-card">
          <SelectItem value="all">Все</SelectItem>
          <SelectItem value="available">Свободен</SelectItem>
          <SelectItem value="busy">Занят</SelectItem>
          <SelectItem value="absent">Отсутствует</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
