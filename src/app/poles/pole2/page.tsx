import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { getPoleBySlug } from "@/src/data/poles-content";
import Pole2Content from "./Pole2Content";

const pole = getPoleBySlug("pole2")!;

export const metadata: Metadata = {
  title: `${pole.titre} | PAPO`,
  description: pole.description,
};

export default function Pole2Page() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <Pole2Content />
      </main>
      <Footer />
    </div>
  );
}
