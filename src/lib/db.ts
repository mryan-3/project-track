import { openDB, DBSchema, IDBPDatabase } from "idb";
import { Task, Column } from "@/store/kanban-store";

export interface SyncOperation {
  id?: number;
  entityType: "task" | "column";
  entityId: string;
  operation: "create" | "update" | "delete";
  payload: any;
  timestamp: number;
}

interface FlowTrackDB extends DBSchema {
  tasks: {
    key: string;
    value: Task;
  };
  columns: {
    key: string;
    value: Column;
  };
  sync_queue: {
    key: number;
    value: SyncOperation;
  };
}

let dbPromise: Promise<IDBPDatabase<FlowTrackDB>> | null = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<FlowTrackDB>("flowtrack_db", 1, {
      upgrade(db) {
        db.createObjectStore("tasks", { keyPath: "id" });
        db.createObjectStore("columns", { keyPath: "id" });
        db.createObjectStore("sync_queue", { keyPath: "id", autoIncrement: true });
      },
    });
  }
  return dbPromise;
}

export async function saveTask(task: Task) {
  const db = await getDB();
  await db.put("tasks", task);
}

export async function saveColumn(column: Column) {
  const db = await getDB();
  await db.put("columns", column);
}

export async function addToSyncQueue(op: Omit<SyncOperation, "id">) {
  const db = await getDB();
  await db.add("sync_queue", op as any);
}

export async function getSyncQueue() {
  const db = await getDB();
  return db.getAll("sync_queue");
}

export async function removeFromSyncQueue(id: number) {
  const db = await getDB();
  await db.delete("sync_queue", id);
}

export async function loadBoardData() {
  const db = await getDB();
  const columns = await db.getAll("columns");
  const tasks = await db.getAll("tasks");
  return { columns, tasks: tasks.filter(t => !t.deleted) };
}

export async function seedDefaultData() {
  const db = await getDB();
  const cols = await db.getAll("columns");
  if (cols.length === 0) {
    const defaultCols: Column[] = [
      { id: "col-1", title: "To Do", position: 1 },
      { id: "col-2", title: "In Progress", position: 2 },
      { id: "col-3", title: "Done", position: 3 },
    ];
    for (const col of defaultCols) {
      await db.put("columns", col);
    }
    return defaultCols;
  }
  return cols;
}
