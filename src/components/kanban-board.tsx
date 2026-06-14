"use client";

import { DndContext, closestCorners } from "@dnd-kit/core";
import { Plus } from "@phosphor-icons/react";
import { BoardColumn } from "./board-column";

const MOCK_DATA = [
  {
    id: "col-1",
    title: "To Do",
    tasks: [
      { id: "task-1", title: "Setup IndexedDB persistence", priority: "high" as const },
      { id: "task-2", title: "Design the sync queue architecture", priority: "medium" as const },
    ]
  },
  {
    id: "col-2",
    title: "In Progress",
    tasks: [
      { id: "task-3", title: "Implement basic drag and drop", priority: "high" as const },
    ]
  },
  {
    id: "col-3",
    title: "Done",
    tasks: [
      { id: "task-4", title: "Setup Next.js with Tailwind v4", priority: "low" as const },
    ]
  }
];

export function KanbanBoard() {
  return (
    <div className="flex-1 overflow-x-auto p-6">
      <DndContext collisionDetection={closestCorners}>
        <div className="flex gap-6 items-start h-full pb-4">
          {MOCK_DATA.map((col) => (
            <BoardColumn key={col.id} id={col.id} title={col.title} tasks={col.tasks} />
          ))}
          
          {/* Add New Column Placeholder */}
          <button className="shrink-0 w-[340px] h-[88px] rounded-[24px] border-2 border-dashed border-border-subtle bg-transparent hover:bg-black/[0.02] hover:border-charcoal-muted transition-colors flex items-center justify-center gap-2 text-charcoal-muted font-medium cursor-pointer outline-none focus:ring-2 focus:ring-vermilion focus:ring-offset-2">
            <Plus size={20} weight="bold" />
            Add New Column
          </button>
        </div>
      </DndContext>
    </div>
  );
}
