"use client";

import { Hammer, User, Wrench, X } from "lucide-react";
import React, { ReactNode, useEffect, useState } from "react";

type Panel = "tools" | "sideProjects";

interface IMobileDock {
  toolsPanel: ReactNode;
  sideProjectsPanel: ReactNode;
}

const TABS: { id: Panel | "profile"; label: string; icon: ReactNode }[] = [
  { id: "profile", label: "Profile", icon: <User size={20} /> },
  { id: "tools", label: "Tools", icon: <Wrench size={20} /> },
  { id: "sideProjects", label: "Side Projects", icon: <Hammer size={20} /> },
];

const MobileDock = ({ toolsPanel, sideProjectsPanel }: IMobileDock) => {
  const [open, setOpen] = useState<Panel | null>(null);

  // Lock body scroll while a sheet is open, and close it on Escape.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const active = TABS.find((tab) => tab.id === (open ?? "profile"));

  // `contents` keeps this wrapper out of the shell's flex row — otherwise its
  // gap-x-8 leaves dead space to the right of the feed on mobile.
  return (
    <div className="contents lg:hidden">
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active?.label}
          className="fixed inset-0 z-50 flex flex-col bg-background/80 backdrop-blur-sm"
        >
          <button
            aria-label={`Close ${active?.label}`}
            className="absolute inset-0 -z-10 cursor-default"
            onClick={() => setOpen(null)}
          />
          <div className="mt-auto max-h-[80vh] overflow-y-auto rounded-t-2xl border-t bg-background pb-24">
            <div className="sticky top-0 flex items-center justify-between border-b bg-background px-4 py-3">
              <span className="text-lg font-bold">{active?.label}</span>
              <button
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-foreground/10"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex flex-col gap-5 p-4">
              {open === "tools" ? toolsPanel : sideProjectsPanel}
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t bg-background/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]"
      >
        {TABS.map((tab) => {
          const isActive = (open ?? "profile") === tab.id;

          return (
            <button
              key={tab.id}
              aria-current={isActive ? "page" : undefined}
              onClick={() =>
                setOpen(tab.id === "profile" ? null : (tab.id as Panel))
              }
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] transition-colors ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default MobileDock;
