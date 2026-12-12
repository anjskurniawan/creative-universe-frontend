import type { Metadata } from "next";
import { OnboardingStatus } from "@/components/Onboarding";

export const metadata: Metadata = { title: "Menunggu persetujuan | Creative Universe" };
export default function Page() { return <OnboardingStatus />; }
