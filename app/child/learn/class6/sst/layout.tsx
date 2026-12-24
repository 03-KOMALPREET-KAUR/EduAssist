import type { Metadata } from "next";
import type { ReactNode } from "react";
import { journalRootClass } from "@/components/sst-journal/fonts";

export const metadata: Metadata = {
  title: "Class 6 Social Science | NeuroConnect",
};

export default function Class6SSTLayout({ children }: { children: ReactNode }) {
  return <div className={journalRootClass}>{children}</div>;
}
