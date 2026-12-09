"use client";

import { useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

import { AppShell, Container, Grid } from "@/components/Layout";
import OperationalAttention from "@/components/OperationalAttention";
import Greeting from "./Greeting";
import AttentionPanel from "./AttentionPanel";
import CreaAI from "./CreaAI";
import { getHomeConfig } from "./home.config";
import type { HomeRole } from "./home.types";

const AppShowcase = dynamic(() => import("./AppShowcase"), { ssr: false });
const showcaseQuery = "(min-width: 1024px)";

function subscribeShowcase(listener: () => void) {
  const media = window.matchMedia(showcaseQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getShowcaseSnapshot() {
  return window.matchMedia(showcaseQuery).matches;
}

function getServerShowcaseSnapshot() {
  return false;
}
import { useHomeExpansion } from "./useHomeExpansion";

export default function Home(
  { role = "creative" }: { role?: HomeRole } = {}
) {
  const scrollContentRef = useRef<HTMLDivElement>(null);
  const showShowcase = useSyncExternalStore(subscribeShowcase, getShowcaseSnapshot, getServerShowcaseSnapshot);
  const config = getHomeConfig(role);
  const hasOperational = config.operational.some(item => item.count > 0);
  const { isMobile, expandedSection, setSectionExpanded } = useHomeExpansion(
    role,
    config.attention.length > 0,
    hasOperational
  );

  return (
    <AppShell className="lg:h-dvh lg:overflow-hidden">
      <Container className="flex flex-1 flex-col lg:min-h-0 py-8 lg:py-10">
        <Grid className="flex-1 lg:min-h-0">
          <div ref={scrollContentRef} className="col-span-4 flex min-w-0 flex-col gap-8 lg:overflow-y-auto md:col-span-8 lg:col-span-4">
            <Greeting {...config.greeting} />
            <CreaAI
              scrollContentRef={scrollContentRef}
              role={role}
              isCollapsible={!isMobile}
              isExpanded={isMobile || expandedSection === "crea-ai"}
              onExpandedChange={next => setSectionExpanded("crea-ai", next)}
            />
            <AttentionPanel
              items={config.attention}
              role={role}
              isCollapsible={!isMobile}
              isExpanded={isMobile || expandedSection === "need-attention"}
              onExpandedChange={next => setSectionExpanded("need-attention", next)}
            />
            {config.operationalRole &&
              <OperationalAttention
                role={config.operationalRole}
                items={config.operational}
                isCollapsible={!isMobile}
                isExpanded={isMobile || expandedSection === "operational-attention"}
                onExpandedChange={next => setSectionExpanded("operational-attention", next)}
              />
            }
          </div>

          {showShowcase && (
            <div className="hidden min-w-0 lg:-my-10 lg:-mr-6 lg:flex lg:items-center xl:-mr-8 lg:col-span-8">
              <AppShowcase role={role} defaultCard={config.defaultCard} />
            </div>
          )}
        </Grid>
      </Container>
    </AppShell>
  );
}
