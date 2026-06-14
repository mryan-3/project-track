import { useKanbanStore, Task, Column } from "@/store/kanban-store";
import { saveTask, saveColumn, addToSyncQueue, getSyncQueue, removeFromSyncQueue } from "./db";

const channel = new BroadcastChannel("flowtrack_channel");
let isApplyingRemoteChange = false;
let isSyncing = false;
const tabId = Math.random().toString(36).substring(7);

// Mock database state on the server
const mockServerState = {
  tasks: new Map<string, { version: number; updatedAt: number; payload: any }>(),
};

let onConflictDetected: (message: string) => void = () => {};

export function registerConflictHandler(handler: (msg: string) => void) {
  onConflictDetected = handler;
}

export function initTabSync() {
  channel.onmessage = (event) => {
    const { type, payload, sender } = event.data;
    if (sender === tabId) return;

    isApplyingRemoteChange = true;
    if (type === "SYNC_BOARD") {
      const { columns, tasks } = payload;
      useKanbanStore.getState().setBoard(columns, tasks);
    }
    isApplyingRemoteChange = false;
  };
}

export function broadcastState(columns: Column[], tasks: Task[]) {
  if (isApplyingRemoteChange) return;
  channel.postMessage({
    type: "SYNC_BOARD",
    payload: { columns, tasks },
    sender: tabId,
  });
}

export async function triggerBackgroundSync() {
  if (isSyncing || !navigator.onLine) return;
  isSyncing = true;

  try {
    const queue = await getSyncQueue();
    if (queue.length === 0) {
      isSyncing = false;
      return;
    }

    for (const op of queue) {
      // Simulate network request duration
      await new Promise(resolve => setTimeout(resolve, 300));

      if (op.entityType === "task") {
        const localTask = op.payload as Task;
        const serverTask = mockServerState.tasks.get(op.entityId);

        if (serverTask) {
          // Conflict Detection (Versions mismatch)
          if (serverTask.version > localTask.version) {
            // Last-Write-Wins (LWW)
            if (serverTask.updatedAt > localTask.updatedAt) {
              onConflictDetected(`Conflict in "${localTask.title}". Kept server edits.`);
              isApplyingRemoteChange = true;
              useKanbanStore.getState().editTask(localTask.id, {
                ...serverTask.payload,
                version: serverTask.version,
                updatedAt: serverTask.updatedAt,
                synced: true,
              });
              isApplyingRemoteChange = false;
            } else {
              onConflictDetected(`Conflict in "${localTask.title}". Applied your offline changes.`);
              const nextVersion = serverTask.version + 1;
              mockServerState.tasks.set(op.entityId, {
                version: nextVersion,
                updatedAt: localTask.updatedAt,
                payload: { ...localTask, version: nextVersion, synced: true }
              });
            }
          } else {
            mockServerState.tasks.set(op.entityId, {
              version: localTask.version,
              updatedAt: localTask.updatedAt,
              payload: { ...localTask, synced: true }
            });
          }
        } else {
          mockServerState.tasks.set(op.entityId, {
            version: localTask.version,
            updatedAt: localTask.updatedAt,
            payload: { ...localTask, synced: true }
          });
        }

        // Set local task status as synced
        isApplyingRemoteChange = true;
        useKanbanStore.getState().editTask(op.entityId, { synced: true });
        isApplyingRemoteChange = false;
      }

      if (op.id !== undefined) {
        await removeFromSyncQueue(op.id);
      }
    }
  } catch (error) {
    console.error("Sync failed", error);
  } finally {
    isSyncing = false;
  }
}

export function initStorePersister() {
  useKanbanStore.subscribe(async (state, prevState) => {
    if (isApplyingRemoteChange) return;

    // 1. Sync Tasks
    const prevTasksMap = new Map(prevState.tasks.map((t) => [t.id, t]));
    for (const task of state.tasks) {
      const prev = prevTasksMap.get(task.id);
      if (!prev || prev.version !== task.version || prev.deleted !== task.deleted) {
        await saveTask(task);
        await addToSyncQueue({
          entityType: "task",
          entityId: task.id,
          operation: task.deleted ? "delete" : (!prev ? "create" : "update"),
          payload: task,
          timestamp: Date.now(),
        });
        if (navigator.onLine) triggerBackgroundSync();
      }
    }

    // 2. Sync Columns
    const prevColsMap = new Map(prevState.columns.map((c) => [c.id, c]));
    for (const col of state.columns) {
      const prev = prevColsMap.get(col.id);
      if (!prev || prev.title !== col.title || prev.position !== col.position) {
        await saveColumn(col);
        await addToSyncQueue({
          entityType: "column",
          entityId: col.id,
          operation: !prev ? "create" : "update",
          payload: col,
          timestamp: Date.now(),
        });
        if (navigator.onLine) triggerBackgroundSync();
      }
    }

    broadcastState(state.columns, state.tasks);
  });
}
