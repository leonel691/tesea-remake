import type { Metadata } from "next";
import PolePageLayout from "@/src/components/PolePageLayout";
import { getPoleBySlug } from "@/src/data/poles-content";

const pole = getPoleBySlug("pole2")!;

export const metadata: Metadata = {
  title: `${pole.titre} | PAPO`,
  description: pole.description,
};

export default function Pole2Page() {
  return <PolePageLayout pole={pole} />;
}
