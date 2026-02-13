"use client";

import { Hero } from "./Hero";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <main>
      <Hero />
      <section className="app-shell">
        <div className="panel-grid">{children}</div>
      </section>
    </main>
  );
}
