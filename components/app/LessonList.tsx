"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ProgressBar } from "@/components/app/ProgressBar";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/services/academy";

const kindLabel: Record<Lesson["kind"], string> = {
  video: "Vídeo",
  practica: "Práctica",
  reto: "Reto",
};

export function LessonList({
  lessons: initialLessons,
  persist,
}: {
  lessons: Lesson[];
  persist: boolean;
}) {
  const [lessons, setLessons] = useState(initialLessons);
  const completed = lessons.filter((l) => l.completed).length;

  async function toggle(id: string) {
    const target = lessons.find((l) => l.id === id);
    if (!target) return;
    const next = !target.completed;

    // Optimista
    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, completed: next } : l))
    );

    if (!persist) return;

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      if (next) {
        await supabase
          .from("lesson_progress")
          .upsert(
            { user_id: user.id, lesson_id: id, completed: true },
            { onConflict: "user_id,lesson_id" }
          );
      } else {
        await supabase
          .from("lesson_progress")
          .delete()
          .eq("user_id", user.id)
          .eq("lesson_id", id);
      }
    } catch {
      // Revertimos si falla la persistencia.
      setLessons((prev) =>
        prev.map((l) => (l.id === id ? { ...l, completed: !next } : l))
      );
    }
  }

  return (
    <div>
      <div className="mb-6">
        <ProgressBar value={completed} total={lessons.length} />
      </div>

      <ul className="glass divide-y divide-line">
        {lessons.map((l) => (
          <li key={l.id}>
            <button
              type="button"
              onClick={() => toggle(l.id)}
              aria-pressed={l.completed}
              className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame/40"
            >
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs",
                  l.completed
                    ? "border-live bg-live/20 text-live"
                    : "border-line text-mist"
                )}
                aria-hidden
              >
                {l.completed ? "✓" : l.position}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate font-medium",
                    l.completed ? "text-mist" : "text-mist-strong"
                  )}
                >
                  {l.title}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-mist">
                  {kindLabel[l.kind]} · {l.duration_label}
                </span>
              </span>
              <span className="shrink-0 font-mono text-xs text-flame">
                {l.completed ? "Hecho" : "Marcar"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
