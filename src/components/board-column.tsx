import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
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
}

export function BoardColumn({ id, title, tasks }: BoardColumnProps) {
  const { setNodeRef } = useDroppable({ id });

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
            <TaskCard key={task.id} {...task} />
          ))}
        </SortableContext>
        
        <div className="px-1 pb-1">
          <AddTaskButton onClick={() => console.log('Add task')} />
        </div>
      </div>
    </div>
  );
}
