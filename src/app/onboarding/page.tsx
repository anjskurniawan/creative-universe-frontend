import type { Metadata } from "next";
import { Onboarding } from "@/components/Onboarding";

export const metadata: Metadata = { title: "Onboarding | Creative Universe" };
export default function Page() { return <Onboarding />; }
