import "../globals.css";
import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { dictionaries } from "@/content";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata(dictionaries.fr);

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <RootShell dict={dictionaries.fr}>{children}</RootShell>;
}
