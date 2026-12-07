import { Suspense } from "react";
import { MessagesPage } from "@/components/Navbar/NavbarActions/UtilityActions/Messages";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <MessagesPage />
    </Suspense>
  );
}
