import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TaskCardContent } from "./task-card-content";

interface TaskCardProps {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
}

export function TaskCard({ id, title, priority }: TaskCardProps) {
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
      className={`bg-surface p-4 rounded-2xl border border-black/[0.04] transition-all duration-300 ${
        isDragging 
          ? "opacity-60 shadow-premium-hover scale-105 z-50 cursor-grabbing" 
          : "shadow-premium hover:shadow-premium-hover hover:-translate-y-1"
      }`}
      {...attributes}
      {...listeners}
    >
      <TaskCardContent id={id} title={title} priority={priority} />
    </div>
  );
}
