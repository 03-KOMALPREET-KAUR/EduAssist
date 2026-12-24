import type { Metadata } from "next";
import type { ReactNode } from "react";
import { journalRootClass } from "@/components/sst-journal/fonts";

export const metadata: Metadata = {
  title: "Class 5 EVS | NeuroConnect",
};

export default function Class5EVSLayout({ children }: { children: ReactNode }) {
  return <div className={journalRootClass}>{children}</div>;
}
