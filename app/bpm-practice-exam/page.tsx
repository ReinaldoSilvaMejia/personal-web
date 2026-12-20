import type { Metadata } from "next";
import { PracticeExam } from "@/components/bpm-practice/PracticeExam";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Test de práctica BPM — Reinaldo Silva Mejía",
  description: "Test de práctica de Introducción al Business Process Management.",
  robots: { index: false, follow: false },
};

export default function BpmPracticeExamPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-[73px] max-[640px]:pt-[89px]">
        <PracticeExam />
      </main>
      <SiteFooter />
    </>
  );
}
