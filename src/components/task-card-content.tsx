import { DotsSix, CalendarBlank } from "@phosphor-icons/react";
import { PriorityBadge } from "./ui/priority-badge";

interface TaskCardContentProps {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  updatedAt: number;
}

export function TaskCardContent({ id, title, priority, updatedAt }: TaskCardContentProps) {
  // Use the last segment of the UUID or a fallback for the task number
  const taskNumber = id.split('-').pop()?.substring(0, 4).toUpperCase() || "0000";
  
  const formattedDate = new Date(updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <PriorityBadge priority={priority} />
        <div className="cursor-grab text-border-subtle hover:text-charcoal-muted active:cursor-grabbing transition-colors">
          <DotsSix weight="bold" size={20} />
        </div>
      </div>
      
      <p className="text-[15px] text-charcoal font-medium leading-snug">{title}</p>
      
      <div className="flex items-center justify-between mt-2 pt-3 border-t border-black/[0.04]">
        <span className="text-xs font-bold text-charcoal-muted">FW-{taskNumber}</span>
        
        <div className="flex items-center gap-3 text-charcoal-muted">
          <div className="flex items-center gap-1">
            <CalendarBlank size={14} weight="bold" />
            <span className="text-xs font-medium">{formattedDate}</span>
          </div>
          <div className="w-5 h-5 rounded-full bg-vermilion text-white flex items-center justify-center text-[10px] font-bold ml-1">
            RM
          </div>
        </div>
      </div>
    </div>
  );
}
