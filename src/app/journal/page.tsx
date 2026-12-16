import type { Metadata } from "next";
import { Suspense } from "react";
import { JournalClient } from "./JournalClient";

export const metadata: Metadata = {
  title: "Журнал",
  description: "Журнал ULKA «Взрослеть интересно»: материалы для подростков и родителей про самостоятельность, интересы, ошибки, игры и общение.",
};

export default function JournalPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: 700 }} aria-busy="true" />}>
      <JournalClient />
    </Suspense>
  );
}
