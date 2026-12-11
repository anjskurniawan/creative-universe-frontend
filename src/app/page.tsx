"use client";

import { Layout } from "@/components/Layout";
import Home from "@/components/Home";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";

export default function Page() {
  const { role } = usePrototypeRole();
  if (!role) return null;

  return (
    <Layout variant="header-only">
      <Home key={role} role={role} />
    </Layout>
  );
}
