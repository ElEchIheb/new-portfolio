import "../globals.css";
import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { dictionaries } from "@/content";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata(dictionaries.en);

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell dict={dictionaries.en}>{children}</RootShell>;
}
