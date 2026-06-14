import { useEffect } from "react";
import { useKanbanStore } from "@/store/kanban-store";

export function useBoardShortcuts() {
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

      const state = useKanbanStore.getState();

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        state.undo();
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        if (state.columns.length > 0) {
          state.addTask(state.columns[0].id, "New Task", "medium");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
}
