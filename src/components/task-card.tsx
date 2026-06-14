import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TaskCardContent } from "./task-card-content";

interface TaskCardProps {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  updatedAt: number;
  dueDate?: number;
  onClick?: () => void;
}

export function TaskCard({ id, title, priority, updatedAt, dueDate, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={`bg-surface p-4 rounded-2xl border transition-all duration-300 ${
        isDragging 
          ? "opacity-60 shadow-premium-hover scale-105 z-50 cursor-grabbing border-vermilion" 
          : "shadow-premium border-black/[0.04] hover:border-charcoal-muted/30 hover:shadow-premium-hover cursor-pointer"
      }`}
      {...attributes}
      {...listeners}
    >
      <TaskCardContent id={id} title={title} priority={priority} updatedAt={updatedAt} dueDate={dueDate} />
    </div>
  );
}
