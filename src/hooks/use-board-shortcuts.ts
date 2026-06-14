import { useEffect } from "react";
import { useKanbanStore } from "@/store/kanban-store";

export function useBoardShortcuts() {
  const columns = useKanbanStore((s) => s.columns);
  const undo = useKanbanStore((s) => s.undo);
  const addTask = useKanbanStore((s) => s.addTask);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.getAttribute("contenteditable") === "true")
      ) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        if (columns[0]) {
          addTask(columns[0].id, "New Task", "medium");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [columns, undo, addTask]);
}
