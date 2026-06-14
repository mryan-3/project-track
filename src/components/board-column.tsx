import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useKanbanStore } from "@/store/kanban-store";
import { TaskCard } from "./task-card";
import { ColumnHeader } from "./column-header";
import { AddTaskButton } from "./add-task-button";

interface Task {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
}

interface BoardColumnProps {
  id: string;
  title: string;
  tasks: Task[];
  onTaskClick?: (taskId: string) => void;
}

export function BoardColumn({ id, title, tasks, onTaskClick }: BoardColumnProps) {
  const { setNodeRef } = useDroppable({ id });
  const addTask = useKanbanStore((s) => s.addTask);
  const [isAdding, setIsAdding] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");

  const handleAdd = () => {
    if (taskTitle.trim()) {
      addTask(id, taskTitle.trim(), "medium");
      setTaskTitle("");
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-col w-[340px] shrink-0 bg-tray rounded-[24px] p-3 border border-border-subtle/50">
      <div className="px-2 pt-2">
        <ColumnHeader title={title} taskCount={tasks.length} />
      </div>
      
      <div 
        ref={setNodeRef}
        className="flex-1 flex flex-col gap-3 min-h-[150px] mt-2"
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} {...task} onClick={() => onTaskClick?.(task.id)} />
          ))}
        </SortableContext>
        
        {isAdding ? (
          <div className="bg-surface p-4 rounded-2xl border border-black/[0.04] shadow-premium flex flex-col gap-2">
            <input 
              type="text"
              placeholder="Task title..."
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAdd();
                if (e.key === "Escape") setIsAdding(false);
              }}
              autoFocus
              className="text-sm font-medium text-charcoal outline-none bg-transparent placeholder:text-charcoal-muted"
            />
            <div className="flex justify-end gap-2 mt-1">
              <button 
                onClick={() => setIsAdding(false)} 
                className="text-xs font-semibold text-charcoal-muted px-2.5 py-1 rounded-full hover:bg-tray transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button 
                onClick={handleAdd} 
                className="text-xs font-semibold text-white bg-vermilion hover:bg-vermilion-hover px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        ) : (
          <div className="px-1 pb-1">
            <AddTaskButton onClick={() => setIsAdding(true)} />
          </div>
        )}
      </div>
    </div>
  );
}
