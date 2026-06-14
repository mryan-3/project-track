"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlass, Bell, Faders, UserPlus, SquaresFour } from "@phosphor-icons/react";
import { Button } from "./ui/button";

export function Navbar() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const o = () => setIsOnline(true);
    const f = () => setIsOnline(false);
    window.addEventListener("online", o);
    window.addEventListener("offline", f);
    return () => {
      window.removeEventListener("online", o);
      window.removeEventListener("offline", f);
    };
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border-subtle bg-surface shadow-sm z-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-vermilion flex items-center justify-center text-white shadow-sm">
            <SquaresFour weight="fill" size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-charcoal">FlowTrack</h1>
        </div>

        <div className="h-6 w-px bg-border-subtle hidden md:block"></div>

        <div className="hidden md:flex items-center gap-3">
          <h2 className="text-[15px] font-semibold text-charcoal">Q3 Roadmap</h2>
          <span className="bg-tray border border-border-subtle text-charcoal-muted text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider">Private</span>
          {isOnline ? (
            <span className="bg-[#E6F3E6] border border-[#2B602B]/10 text-[#2B602B] text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4D994D]" />
              Synced
            </span>
          ) : (
            <span className="bg-[#FDECE9] border border-[#992211]/10 text-[#992211] text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E24A2A] animate-pulse" />
              Offline Mode
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden lg:block">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-muted" size={16} />
          <input
            type="text"
            placeholder="Search tasks..."
            className="h-9 w-64 pl-9 pr-4 rounded-full bg-tray border-transparent focus:border-border-subtle focus:bg-surface focus:ring-2 focus:ring-vermilion/20 text-sm outline-none transition-all placeholder:text-charcoal-muted"
          />
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-full text-charcoal-muted hover:bg-tray">
            <Faders size={20} />
          </Button>
          <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-full text-charcoal-muted hover:bg-tray">
            <Bell size={20} />
          </Button>
        </div>

        <div className="h-6 w-px bg-border-subtle hidden sm:block"></div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-sage flex items-center justify-center text-white text-xs font-bold z-20">RM</div>
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-clay flex items-center justify-center text-white text-xs font-bold z-10">JD</div>
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-tray flex items-center justify-center text-charcoal-muted text-xs font-bold z-0">+3</div>
          </div>
          <Button variant="secondary" size="sm" className="hidden sm:flex rounded-full px-4 font-semibold text-xs h-8">
            <UserPlus size={16} className="mr-1.5" /> Share
          </Button>
        </div>
      </div>
    </header>
  );
}
