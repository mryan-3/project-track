import { useEffect, useState } from "react";
import { useKanbanStore } from "@/store/kanban-store";
import { loadBoardData, seedDefaultData } from "@/lib/db";
import {
  initTabSync,
  initStorePersister,
  triggerBackgroundSync,
  registerConflictHandler,
} from "@/lib/sync-engine";

export function useBoardSync() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);
  const [conflictMessage, setConflictMessage] = useState<string | null>(null);
  const setBoard = useKanbanStore((state) => state.setBoard);

  useEffect(() => {
    async function initBoard() {
      const columns = await seedDefaultData();
      const { tasks } = await loadBoardData();
      setBoard(columns, tasks);
      setIsLoaded(true);

      initTabSync();
      initStorePersister();

      registerConflictHandler((msg) => {
        setConflictMessage(msg);
        setTimeout(() => setConflictMessage(null), 4000);
      });

      if (navigator.onLine) {
        triggerBackgroundSync();
      }
    }

    initBoard();

    const handleOnline = () => {
      setIsOnline(true);
      triggerBackgroundSync();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [setBoard]);

  return { isLoaded, isOnline, conflictMessage };
}
