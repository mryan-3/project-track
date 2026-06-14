You’ve joined **FlowTrack**, a productivity startup building a task management tool for remote teams in regions with unreliable internet.

The product requirement:

> The app must work fully offline and sync reliably when connection returns.

Your task:

Build a **Local-First Kanban Application** with offline persistence, background sync simulation, conflict resolution, and optimistic UI.

This is not just drag-and-drop columns.

This is a **state synchronization problem disguised as a UI project.**

---

# Objective

Build a Kanban board app that:

 Works fully offline  
 Persists data locally  
 Simulates backend sync  
 Handles sync conflicts  
 Uses optimistic updates  
 Supports multi-tab consistency  
 Has smooth drag-and-drop  
 Has undo/redo  
 Has system-level architecture  

---

# Required Stack

- React (or Next.js App Router)
- TypeScript (required)
- IndexedDB (required — not just localStorage)
- Zustand / Redux Toolkit (recommended)
- React DnD or dnd-kit
- Service Worker (required)
- Playwright (E2E)
- Vitest (unit tests)

You may NOT:

- Use Firebase
- Use Supabase
- Use a real backend
- Fake offline behavior

Everything must be local-first.

---

# Data Model

Each board contains:

```
Board
  id
  name
  createdAt
  updatedAt
  version

Column
  id
  boardId
  title
  position

Task
  id
  columnId
  title
  description
  priority
  createdAt
  updatedAt
  version
  deleted (boolean)
```

You must implement:

- Versioning per entity
- Soft deletes
- Sync status tracking

---

# Core Features

---

## 1️ Board View

- Multiple columns
- Drag tasks between columns
- Reorder columns
- Reorder tasks inside column
- Infinite vertical scroll

Must feel smooth at 60fps.

---

## 2️ Task Operations

Users must:

- Create task
- Edit task
- Delete task
- Change priority
- Move task
- Undo last action

All operations must be:

- Optimistic
- Persisted immediately to IndexedDB
- Added to a “pending sync queue”

---

## 3️ Offline-First Behavior

App must:

- Work with no internet
- Cache app shell
- Persist board state
- Allow full interaction offline

Simulate backend sync by:

- Having a mock “server sync” function
- That runs when navigator.onLine becomes true

---

## 4️ Background Sync Engine

You must implement:

A local sync queue:

```
[
  {
    id,
    entityType,
    entityId,
    operation,
    payload,
    timestamp
  }
]
```

When online:

- Batch process queue
- Mark entities as synced
- Clear queue
- Handle conflicts

---

## 5️ Conflict Resolution

Simulate scenario:

- Two tabs open
- Same task edited in both

You must:

- Use version numbers
- Detect conflict
- Apply “last write wins”
- Show conflict toast notification

---

## 6️ Multi-Tab Synchronization

If user opens two tabs:

- Changes in one tab reflect in the other instantly
- Use BroadcastChannel API
- Avoid infinite update loops

---

## 7️ Undo / Redo System

Must:

- Track operations
- Revert changes
- Work across drag operations
- Respect versioning

---

#  Service Worker Requirements

Must:

- Cache app shell
- Provide offline fallback
- Cache static assets
- Handle version invalidation

Bonus:

- Background sync via service worker

---

# Performance Constraints

- Must handle 1000+ tasks without freezing
- Avoid full board re-renders
- Use memoization properly
- Avoid unnecessary drag re-renders
- IndexedDB writes must not block UI

---

#  UI/UX Expectations

- Modern minimal UI (Linear-inspired)
- Smooth drag animation
- Hover states
- Keyboard shortcuts:
  - N → new task
  - Cmd/Ctrl + Z → undo
- Responsive (mobile + desktop)
- No dark mode

---

# Edge Cases

- Delete column with tasks
- Rapid drag events
- Undo after column deletion
- Offline → online mid-edit
- Tab closed mid-sync
- Sync queue corruption
- IndexedDB failure

---

#  Architecture Expectations

Separate:

- UI layer
- Store layer
- Persistence layer
- Sync engine
- Conflict resolver
- Service worker logic

No business logic inside components.

---

# Testing Requirements

Unit tests for:

- Sync queue logic
- Conflict detection
- Version comparison
- Undo system

E2E tests for:

- Drag task
- Offline mode
- Multi-tab update
- Reload persistence

---