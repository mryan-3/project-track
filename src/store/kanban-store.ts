import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

export interface Task {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high";
  dueDate?: number;
  createdAt: number;
  updatedAt: number;
  version: number;
  deleted: boolean;
  synced: boolean;
}

export interface Column {
  id: string;
  title: string;
  position: number;
}

interface BoardState {
  columns: Column[];
  tasks: Task[];
  past: Array<{ columns: Column[]; tasks: Task[] }>;
  future: Array<{ columns: Column[]; tasks: Task[] }>;
  
  // Actions
  setBoard: (columns: Column[], tasks: Task[]) => void;
  addTask: (columnId: string, title: string, priority: "low" | "medium" | "high") => void;
  moveTask: (taskId: string, targetColId: string, targetIndex: number) => void;
  editTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  undo: () => void;
  redo: () => void;
}

const pushHistory = (state: BoardState) => ({
  past: [...state.past.slice(-19), { columns: state.columns, tasks: state.tasks }],
  future: [],
});

export const useKanbanStore = create<BoardState>((set) => ({
  columns: [],
  tasks: [],
  past: [],
  future: [],

  setBoard: (columns, tasks) => set({ columns, tasks }),

  addTask: (columnId, title, priority) => set((state) => {
    const newTask: Task = {
      id: `task-${uuidv4()}`,
      columnId,
      title,
      priority,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      version: 1,
      deleted: false,
      synced: false,
    };
    return {
      ...pushHistory(state),
      tasks: [...state.tasks, newTask],
    };
  }),

  moveTask: (taskId, targetColId, targetIndex) => set((state) => {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return {};

    const otherTasks = state.tasks.filter((t) => t.id !== taskId);
    const updatedTask = {
      ...task,
      columnId: targetColId,
      updatedAt: Date.now(),
      version: task.version + 1,
      synced: false,
    };

    // Reorder task list so targetIndex is respected
    const colTasks = otherTasks.filter((t) => t.columnId === targetColId);
    const nonColTasks = otherTasks.filter((t) => t.columnId !== targetColId);
    
    colTasks.splice(targetIndex, 0, updatedTask);
    
    return {
      ...pushHistory(state),
      tasks: [...nonColTasks, ...colTasks],
    };
  }),

  editTask: (taskId, updates) => set((state) => {
    const updatedTasks = state.tasks.map((t) =>
      t.id === taskId
        ? { ...t, ...updates, updatedAt: Date.now(), version: t.version + 1, synced: false }
        : t
    );
    return {
      ...pushHistory(state),
      tasks: updatedTasks,
    };
  }),

  deleteTask: (taskId) => set((state) => {
    // Soft delete: set deleted: true, version + 1
    const updatedTasks = state.tasks.map((t) =>
      t.id === taskId
        ? { ...t, deleted: true, updatedAt: Date.now(), version: t.version + 1, synced: false }
        : t
    );
    return {
      ...pushHistory(state),
      tasks: updatedTasks,
    };
  }),

  undo: () => set((state) => {
    if (state.past.length === 0) return {};
    const previous = state.past[state.past.length - 1];
    const newPast = state.past.slice(0, -1);
    return {
      past: newPast,
      future: [{ columns: state.columns, tasks: state.tasks }, ...state.future],
      columns: previous.columns,
      tasks: previous.tasks.map(t => ({
        ...t,
        version: t.version + 1,
        updatedAt: Date.now(),
        synced: false
      })),
    };
  }),

  redo: () => set((state) => {
    if (state.future.length === 0) return {};
    const next = state.future[0];
    const newFuture = state.future.slice(1);
    return {
      past: [...state.past, { columns: state.columns, tasks: state.tasks }],
      future: newFuture,
      columns: next.columns,
      tasks: next.tasks.map(t => ({
        ...t,
        version: t.version + 1,
        updatedAt: Date.now(),
        synced: false
      })),
    };
  }),
}));
