import { KanbanBoard } from "@/components/kanban-board";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col h-full bg-alabaster overflow-hidden">
      <Navbar />
      <KanbanBoard />
    </main>
  );
}
