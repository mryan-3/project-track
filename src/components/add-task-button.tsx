import { Plus } from "@phosphor-icons/react";
import { Button } from "./ui/button";

export function AddTaskButton({ onClick }: { onClick: () => void }) {
  return (
    <Button 
      variant="ghost" 
      className="w-full mt-2 justify-start text-charcoal-muted hover:text-charcoal border border-dashed border-transparent hover:border-border-subtle"
      onClick={onClick}
    >
      <Plus weight="bold" className="mr-2" />
      <span>New Task</span>
    </Button>
  );
}
