"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { Project } from "@/content/projects";
import { BrowserFrame } from "./BrowserFrame";
import { PhoneFrame } from "./PhoneFrame";
import { ScrollCapture } from "./ScrollCapture";
import { ApiTerminal } from "./ApiTerminal";

type Mode = "desktop" | "mobile";

export function ProjectViewer({ project }: { project: Project }) {
  const [mode, setMode] = useState<Mode>("desktop");
  const host = project.liveUrl ? new URL(project.liveUrl).host : project.title;

  if (!project.captures) {
    return project.apiExample ? <ApiTerminal {...project.apiExample} /> : null;
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-[0.9rem] text-muted">Role dentro da tela para navegar pelo site.</p>
        <div role="radiogroup" aria-label="Visualização" className="inline-flex rounded-[var(--radius-btn)] border border-line bg-surface p-1">
          {(
            [
              ["desktop", "Desktop", Monitor],
              ["mobile", "Mobile", Smartphone],
            ] as const
          ).map(([value, label, Icon]) => (
            <label
              key={value}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-[7px] px-3 py-1.5 text-[0.88rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                mode === value ? "bg-surface-2 text-text" : "text-muted hover:text-text"
              }`}
            >
              <input
                type="radio"
                name="viewport"
                value={value}
                checked={mode === value}
                onChange={() => setMode(value)}
                className="absolute inset-0 m-0 cursor-pointer appearance-none opacity-0"
              />
              <Icon aria-hidden className="size-4" />
              {label}
            </label>
          ))}
        </div>
      </div>

      {mode === "desktop" ? (
        <BrowserFrame host={host}>
          <ScrollCapture
            capture={project.captures.desktop}
            label={`Captura do site ${project.title} no desktop, role para navegar`}
            className="h-[min(70vh,720px)]"
            sizes="(min-width: 1200px) 1136px, 100vw"
          />
        </BrowserFrame>
      ) : (
        <PhoneFrame>
          <ScrollCapture
            capture={project.captures.mobile}
            label={`Captura do site ${project.title} no celular, role para navegar`}
            className="h-[640px] max-h-[75vh]"
            sizes="336px"
          />
        </PhoneFrame>
      )}
    </div>
  );
}
