"use client";

import { useState } from "react";
import Add from "@react-spectrum/s2/icons/Add";
import AppSideNav, { ActionItem, useAppSideNavState } from "@/components/AppSideNav";
import "../action-guides.css";

export default function MobileActionPreview() {
  const state = useAppSideNavState("hamburger", "partial");
  const [count, setCount] = useState(0);

  return (
    <>
      <span data-mobile-action-guide hidden />
      <AppSideNav
        label="Mobile action example"
        state={{ ...state, isMobile: true, mobileOpen: true }}
        surface="header"
        inset
        topContent={<ActionItem icon={<Add />} label="New" onPress={() => setCount(value => value + 1)} />}
      />
      <span role="status" className="sr-only">{count > 0 ? `New action previewed ${count} times.` : ""}</span>
    </>
  );
}
