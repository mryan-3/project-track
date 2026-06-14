import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { useKanbanStore } from "@/store/kanban-store";
import { v4 as uuidv4 } from "uuid";

export function AddColumnButton() {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const columns = useKanbanStore((s) => s.columns);
  const setBoard = useKanbanStore((s) => s.setBoard);
  const tasks = useKanbanStore((s) => s.tasks);

  const handleAdd = () => {
    if (title.trim()) {
      const newCol = { id: `col-${uuidv4()}`, title: title.trim(), position: columns.length + 1 };
      setBoard([...columns, newCol], tasks);
      setTitle("");
      setIsAdding(false);
    }
  };

  if (isAdding) {
    return (
      <div className="shrink-0 w-[340px] p-4 bg-surface rounded-[24px] border-2 border-border-subtle shadow-premium">
        <input 
          type="text"
          placeholder="Column name..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
            if (e.key === "Escape") setIsAdding(false);
          }}
          autoFocus
          className="w-full text-sm font-medium text-charcoal outline-none bg-tray rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-vermilion/20 border border-transparent focus:border-border-subtle"
        />
        <div className="flex justify-end gap-2 mt-3">
          <button onClick={() => setIsAdding(false)} className="text-xs font-semibold text-charcoal-muted px-3 py-1.5 rounded-full hover:bg-tray transition-colors cursor-pointer">Cancel</button>
          <button onClick={handleAdd} className="text-xs font-semibold text-white bg-vermilion hover:bg-vermilion-hover px-4 py-1.5 rounded-full transition-colors shadow-sm cursor-pointer">Save</button>
        </div>
      </div>
    );
  }

  return (
    <button 
      onClick={() => setIsAdding(true)}
      className="shrink-0 w-[340px] h-[88px] rounded-[24px] border-2 border-dashed border-border-subtle bg-transparent hover:bg-black/[0.02] hover:border-charcoal-muted transition-colors flex items-center justify-center gap-2 text-charcoal-muted font-medium cursor-pointer outline-none focus:ring-2 focus:ring-vermilion focus:ring-offset-2"
    >
      <Plus size={20} weight="bold" />
      Add New Column
    </button>
  );
}
