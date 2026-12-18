import { ComingSoon } from "@/components/ComingSoon";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Abstracts" };

export default function Page() {
  return (
    <ComingSoon title="Abstracts">
      Abstract submission for MCBIOS 2027 is open now. The abstract deadline is
      February 15, 2027, and the late-breaking abstract deadline is February 28,
      2027.
    </ComingSoon>
  );
}
