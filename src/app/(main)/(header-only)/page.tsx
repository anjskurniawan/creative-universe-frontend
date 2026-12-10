"use client";

import Home from "@/components/Home";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Page() {
  const { role } = usePrototypeRole();
  return role ? <Home key={role} role={role} /> : null;
}
