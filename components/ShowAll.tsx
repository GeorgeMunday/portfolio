"use client";
import { useState, type ReactNode } from "react";

// Shows the first `n` items with a Show all toggle; `expanded` lists everything with no toggle.
export default function ShowAll({ items, n, label, expanded = false }: { items: ReactNode[]; n: number; label: string; expanded?: boolean }) {
  const [all, setAll] = useState(expanded);
  return (
    <>
      {all ? items : items.slice(0, n)}
      {!expanded && items.length > n && (
        <button className="all" type="button" onClick={() => setAll(!all)}>{all ? "Show less ↑" : label}</button>
      )}
    </>
  );
}
