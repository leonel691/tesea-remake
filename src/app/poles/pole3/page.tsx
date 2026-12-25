import type { Metadata } from "next";
import PolePageLayout from "@/src/components/PolePageLayout";
import { getPoleBySlug } from "@/src/data/poles-content";

const pole = getPoleBySlug("pole3")!;

export const metadata: Metadata = {
  title: `${pole.titre} | PAPO`,
  description: pole.description,
};

export default function Pole3Page() {
  return <PolePageLayout pole={pole} />;
}
