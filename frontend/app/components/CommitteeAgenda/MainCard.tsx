"use client";

import { useEffect, useState } from "react";
import AgendaPopup from "./AgendaPopup";
import Card from "./Card";
import { committees, type Committee } from "./committees";

export default function MainCard() {
  const [selected, setSelected] = useState<Committee | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(committees.find((c) => c.id === id) ?? null);
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) =>
      e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-6">
        {committees.map((c) => (
          <Card
            key={c.id}
            committee={c}
            isSelected={isOpen && selected?.id === c.id}
            onSelect={handleSelect}
          />
        ))}
      </div>
      <AgendaPopup
        committee={selected}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
