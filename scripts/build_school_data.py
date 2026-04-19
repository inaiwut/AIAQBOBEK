from __future__ import annotations

import json
import re
import shutil
from pathlib import Path
from typing import Any

import pandas as pd
from openpyxl import load_workbook


ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"

SOURCE_PROJECT_DIR = Path("/Users/adina/Downloads/aqbobek-ai-zavuch/aqbobek-ai-zavuch ")
SOURCE_DATA_DIR = SOURCE_PROJECT_DIR / "data"
SCHEDULE_XLSX = Path("/Users/adina/Downloads/для хакатона расписание (1).xlsx")
TEACHER_LOAD_XLSX = Path("/Users/adina/Downloads/нагрузка учителей для хакатона 2025-2026 (1).xlsx")

DAY_NAMES = ["Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі"]
CLASS_COLUMNS = {
    "7A": (2, 3),
    "7B": (4, 5),
    "7C": (6, 7),
    "8A": (8, 9),
    "8B": (10, 11),
    "8C": (12, 13),
    "8D": (14, 15),
    "9A": (16, 17),
    "9B": (18, 19),
    "10A": (20, 21),
    "10B": (22, 23),
    "11A": (26, 27),
    "11B": (28, 29),
}
JSON_FILES_TO_COPY = [
    "attendance_reports.json",
    "incidents.json",
    "tasks.json",
    "substitutions.json",
    "notifications.json",
    "regulations.json",
    "regulation_chunks.json",
    "staff_directory.json",
    "staff_extended.json",
]
VALID_CLASS_NAME = re.compile(r"^\d{1,2}[A-ZА-Я]$")


def clean_value(value: Any) -> str:
    if pd.isna(value):
        return ""
    return str(value).replace("\xa0", " ").strip()


def detect_day(values: list[Any]) -> str | None:
    row_text = " | ".join(clean_value(value) for value in values)
    for day in DAY_NAMES:
        if day in row_text:
            return day
    return None


def is_time_row(time_text: Any, lesson_number: Any) -> bool:
    time_string = clean_value(time_text)
    lesson_string = clean_value(lesson_number)
    return (
        lesson_string.isdigit()
        and any(char.isdigit() for char in time_string)
        and ("–" in time_string or "-" in time_string)
    )


def parse_schedule() -> list[dict[str, Any]]:
    dataframe = pd.read_excel(SCHEDULE_XLSX, sheet_name="сабақ кестесі", header=None)
    records: list[dict[str, Any]] = []
    current_day: str | None = None

    for idx in range(len(dataframe)):
        row = dataframe.iloc[idx].tolist()
        day = detect_day(row)
        if day:
            current_day = day
            continue

        if not is_time_row(row[0], row[1]):
            continue

        for class_name, (subject_col, room_col) in CLASS_COLUMNS.items():
            subject_teacher = clean_value(row[subject_col])
            room = clean_value(row[room_col])
            if not subject_teacher:
                continue

            records.append(
                {
                    "day": current_day,
                    "time": clean_value(row[0]),
                    "lesson": int(clean_value(row[1])),
                    "class": class_name,
                    "subject_teacher": subject_teacher,
                    "room": room,
                }
            )

    return records


def parse_teachers() -> tuple[list[dict[str, Any]], dict[str, int]]:
    dataframe = pd.read_excel(TEACHER_LOAD_XLSX, sheet_name="Жүктеме 2025-2026", header=None)

    class_headers: dict[int, str] = {}
    for col in range(4, len(dataframe.columns)):
        class_name = clean_value(dataframe.iloc[1, col])
        normalized_class_name = class_name.upper().replace("Д", "D")
        if normalized_class_name and VALID_CLASS_NAME.match(normalized_class_name):
            class_headers[col] = normalized_class_name

    class_sizes: dict[str, int] = {}
    for col, class_name in class_headers.items():
        raw_size = clean_value(dataframe.iloc[2, col])
        if raw_size.isdigit():
            class_sizes[class_name] = int(raw_size)

    teachers: list[dict[str, Any]] = []
    current_teacher: str | None = None
    current_subjects: set[str] = set()
    current_load = 0
    current_classes: set[str] = set()

    def flush_teacher() -> None:
        nonlocal current_teacher, current_subjects, current_load, current_classes
        if not current_teacher:
            return
        teachers.append(
            {
                "teacher_name": current_teacher,
                "subjects": sorted(current_subjects),
                "weekly_load": current_load,
                "status": "active",
                "classes": sorted(current_classes),
            }
        )

    for idx in range(3, len(dataframe)):
        row = dataframe.iloc[idx]
        teacher_name = clean_value(row[1])
        subject = clean_value(row[3]).lower()

        if teacher_name:
            flush_teacher()
            current_teacher = teacher_name
            current_subjects = set()
            current_load = 0
            current_classes = set()

        if not current_teacher:
            continue

        if subject:
            current_subjects.add(subject)

        row_load = 0
        for col, class_name in class_headers.items():
            cell_value = clean_value(row[col])
            if not cell_value:
                continue
            try:
                load_value = int(float(cell_value))
            except ValueError:
                continue
            row_load += load_value
            if load_value > 0:
                current_classes.add(class_name)

        current_load += row_load

    flush_teacher()
    return teachers, class_sizes


def parse_room_catalog() -> list[dict[str, Any]]:
    workbook = load_workbook(TEACHER_LOAD_XLSX, data_only=True)
    worksheet = workbook["Кабинеттер тізімі"]
    rooms: list[dict[str, Any]] = []

    for row in worksheet.iter_rows(min_row=2, values_only=True):
        if not any(row):
            continue
        room_id = clean_value(row[1])
        if not room_id:
            continue
        capacity = clean_value(row[3])
        rooms.append(
            {
                "room": room_id,
                "floor": clean_value(row[2]) or None,
                "capacity": int(capacity) if capacity.isdigit() else None,
                "assigned_class": clean_value(row[4]) or None,
                "manager": clean_value(row[5]) or None,
                "description": clean_value(row[6]) or None,
            }
        )

    return rooms


def parse_day_routine() -> list[dict[str, Any]]:
    workbook = load_workbook(SCHEDULE_XLSX, data_only=True)
    worksheet = workbook["күн тәртібі"]
    routine: list[dict[str, Any]] = []

    for row in worksheet.iter_rows(min_row=2, values_only=True):
        lesson = clean_value(row[0])
        entry = clean_value(row[1])
        if not entry:
            continue
        routine.append(
            {
                "lesson": lesson or None,
                "entry": entry,
                "type": "lesson" if lesson and lesson.isdigit() else "break",
            }
        )

    return routine


def write_json(filename: str, data: Any) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    path = DATA_DIR / filename
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def copy_seed_json() -> None:
    for filename in JSON_FILES_TO_COPY:
        source = SOURCE_DATA_DIR / filename
        destination = DATA_DIR / filename
        shutil.copy2(source, destination)


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    copy_seed_json()

    schedule = parse_schedule()
    teachers, class_sizes = parse_teachers()
    rooms = parse_room_catalog()
    routine = parse_day_routine()

    write_json("master_schedule.json", schedule)
    write_json("teachers.json", teachers)
    write_json("class_sizes.json", class_sizes)
    write_json("room_catalog.json", rooms)
    write_json("day_routine.json", routine)

    print("Built school data into", DATA_DIR)
    print("Schedule slots:", len(schedule))
    print("Teachers:", len(teachers))
    print("Rooms:", len(rooms))
    print("Classes:", len(class_sizes))


if __name__ == "__main__":
    main()
