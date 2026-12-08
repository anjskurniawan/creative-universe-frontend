import { Suspense } from "react";
import { MessagesPage } from "@/components/Messages";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <MessagesPage />
    </Suspense>
  );
}
