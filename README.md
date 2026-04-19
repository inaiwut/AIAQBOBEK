# Aqbobek AI Zavuch Unified Dashboard

Единый проект, который:

- сохраняет UI/UX первого `Next.js`-проекта;
- использует данные и предметную модель второго MVP;
- подтягивает актуальные расписание и нагрузку из Excel-файлов хакатона.

## Источники данных

- расписание: `/Users/adina/Downloads/для хакатона расписание (1).xlsx`
- нагрузка учителей: `/Users/adina/Downloads/нагрузка учителей для хакатона 2025-2026 (1).xlsx`
- seed JSON и регламенты: `/Users/adina/Downloads/aqbobek-ai-zavuch/aqbobek-ai-zavuch /data`

## Как обновить данные

```bash
npm run data:build
```

Скрипт пересоберет локальные файлы в `data/`.

## Как запустить

```bash
npm install
npm run dev
```

Для production-проверки:

```bash
npm run build
npm run start
```
