import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { getPoleBySlug } from "@/src/data/poles-content";
import Pole1Content from "./Pole1Content";

const pole = getPoleBySlug("pole1")!;

export const metadata: Metadata = {
  title: `${pole.titre} | PAPO`,
  description: pole.description,
};

export default function Pole1Page() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <Pole1Content />
      </main>
      <Footer />
    </div>
  );
}
