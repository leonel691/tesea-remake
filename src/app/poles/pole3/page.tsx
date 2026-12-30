import type { Metadata } from "next";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { getPoleBySlug } from "@/src/data/poles-content";
import Pole3Content from "./Pole3Content";

const pole = getPoleBySlug("pole3")!;

export const metadata: Metadata = {
  title: `${pole.titre} | PAPO`,
  description: pole.description,
};

export default function Pole3Page() {
  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <main>
        <Pole3Content />
      </main>
      <Footer />
    </div>
  );
}