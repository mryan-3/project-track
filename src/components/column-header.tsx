import { DotsThree } from "@phosphor-icons/react";
import { Button } from "./ui/button";

interface ColumnHeaderProps {
  title: string;
  taskCount: number;
}

export function ColumnHeader({ title, taskCount }: ColumnHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4 px-1">
      <div className="flex items-center gap-2">
        <h3 className="font-semibold text-charcoal">{title}</h3>
        <span className="bg-border-subtle text-charcoal-muted text-xs font-bold px-2 py-0.5 rounded-full">
          {taskCount}
        </span>
      </div>
      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
        <DotsThree weight="bold" size={20} />
      </Button>
    </div>
  );
}
