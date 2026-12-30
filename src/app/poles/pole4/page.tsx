import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { getPoleBySlug } from "@/src/data/poles-content";
import Pole4Content from "./Pole4Content";

const pole = getPoleBySlug("pole4")!;

export const metadata: Metadata = {
  title: `${pole.titre} | PAPO`,
  description: pole.description,
};

export default function Pole4Page() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <Pole4Content />
      </main>
      <Footer />
    </div>
  );
}