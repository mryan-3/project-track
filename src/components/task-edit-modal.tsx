import { useState } from "react";
import { X } from "@phosphor-icons/react";
import { useKanbanStore, Task } from "@/store/kanban-store";

interface TaskEditModalProps {
  taskId: string;
  onClose: () => void;
}

export function TaskEditModal({ taskId, onClose }: TaskEditModalProps) {
  const task = useKanbanStore((s) => s.tasks.find((t) => t.id === taskId));
  const editTask = useKanbanStore((s) => s.editTask);

  const [title, setTitle] = useState(task?.title || "");
  const [desc, setDesc] = useState(task?.description || "");
  const [priority, setPriority] = useState<Task["priority"]>(task?.priority || "medium");
  const [dueDate, setDueDate] = useState<string>(
    task?.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ""
  );

  if (!task) return null;

  const handleSave = () => {
    editTask(taskId, { 
      title, 
      description: desc, 
      priority, 
      dueDate: dueDate ? new Date(dueDate).getTime() : undefined 
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/20 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-surface w-full max-w-md rounded-3xl shadow-premium border border-border-subtle overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle">
          <h3 className="font-semibold text-charcoal">Edit Task</h3>
          <button onClick={onClose} className="text-charcoal-muted hover:bg-tray p-1.5 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-charcoal-muted uppercase tracking-wider">Title</label>
            <input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              className="bg-tray rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-vermilion/20 focus:bg-surface border border-transparent focus:border-border-subtle"
            />
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-charcoal-muted uppercase tracking-wider">Description</label>
            <textarea 
              value={desc} 
              onChange={(e) => setDesc(e.target.value)} 
              rows={3}
              placeholder="Add details..."
              className="bg-tray rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-vermilion/20 focus:bg-surface border border-transparent focus:border-border-subtle resize-none"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-xs font-semibold text-charcoal-muted uppercase tracking-wider">Priority</label>
              <div className="flex gap-2">
                {(["low", "medium", "high"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      priority === p 
                        ? "bg-vermilion text-white shadow-sm" 
                        : "bg-tray text-charcoal hover:bg-black/[0.04]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 w-[140px]">
              <label className="text-xs font-semibold text-charcoal-muted uppercase tracking-wider">Due Date</label>
              <input 
                type="date"
                value={dueDate} 
                onChange={(e) => setDueDate(e.target.value)} 
                className="bg-tray rounded-xl px-3 py-2.5 text-sm font-medium text-charcoal outline-none focus:ring-2 focus:ring-vermilion/20 focus:bg-surface border border-transparent focus:border-border-subtle cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-tray flex justify-end gap-3 border-t border-border-subtle">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-charcoal-muted hover:bg-black/[0.04] rounded-xl transition-colors cursor-pointer">Cancel</button>
          <button onClick={handleSave} className="px-5 py-2 text-sm font-semibold text-white bg-vermilion hover:bg-vermilion-hover rounded-xl shadow-sm transition-colors cursor-pointer">Save Changes</button>
        </div>
      </div>
    </div>
  );
}
