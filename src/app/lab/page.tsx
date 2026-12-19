import type { Metadata } from "next";
import { LabView } from "./LabView";

/** Internal review page for the signature visual. Not linked, not indexed. */
export const metadata: Metadata = {
  title: "Signature visual prototype",
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return <LabView />;
}
