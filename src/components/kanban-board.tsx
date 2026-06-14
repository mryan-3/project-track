"use client";

import { DndContext, closestCorners, DragEndEvent } from "@dnd-kit/core";
import { useKanbanStore } from "@/store/kanban-store";
import { useBoardSync } from "@/hooks/use-board-sync";
import { useBoardShortcuts } from "@/hooks/use-board-shortcuts";
import { BoardColumn } from "./board-column";

export function KanbanBoard() {
  const { isLoaded, conflictMessage } = useBoardSync();
  useBoardShortcuts();
  const columns = useKanbanStore((s) => s.columns);
  const tasks = useKanbanStore((s) => s.tasks);
  const moveTask = useKanbanStore((s) => s.moveTask);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;

    const targetCol = columns.find((c) => c.id === overId);
    let targetColId = overId;
    let targetIndex = 0;

    if (!targetCol) {
      const targetCard = tasks.find((t) => t.id === overId);
      if (!targetCard) return;
      targetColId = targetCard.columnId;
      
      const colTasks = tasks.filter((t) => t.columnId === targetColId && !t.deleted);
      targetIndex = colTasks.findIndex((t) => t.id === overId);
    } else {
      const colTasks = tasks.filter((t) => t.columnId === targetColId && !t.deleted);
      targetIndex = colTasks.length;
    }

    moveTask(taskId, targetColId, targetIndex);
  };

  if (!isLoaded) return <div className="flex-1 p-6 text-charcoal-muted">Syncing workspace...</div>;

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative">
      {conflictMessage && (
        <div className="absolute top-4 right-6 bg-vermilion text-white px-4 py-2.5 rounded-xl shadow-lg z-50 text-sm font-semibold animate-slide-in">
          {conflictMessage}
        </div>
      )}
      
      <div className="flex-1 overflow-x-auto p-6">
        <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
          <div className="flex gap-6 items-start h-full pb-4">
            {columns.map((col) => (
              <BoardColumn 
                key={col.id} 
                id={col.id} 
                title={col.title} 
                tasks={tasks.filter((t) => t.columnId === col.id && !t.deleted)} 
              />
            ))}
          </div>
        </DndContext>
      </div>
    </div>
  );
}
