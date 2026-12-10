"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AIButton } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import { AppShell, Container, Grid } from "@/components/Layout";
import OperationalAttention from "@/components/OperationalAttention";
import Greeting from "./Greeting";
import AttentionPanel from "./AttentionPanel";
import WorkspaceList from "./WorkspaceList";
import WorkspaceActions from "./WorkspaceActions";
import DashboardAccess from "./DashboardAccess";
import { getHomeConfig } from "./home.config";
import { workspaceByRole } from "./workspace.data";
import type { WorkspaceConfig } from "./workspace.types";
import type { HomeRole } from "./home.types";
import { useHomeExpansion } from "./useHomeExpansion";
import styles from "./Home.module.css";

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

export default function Home({ role = "creative" }: { role?: HomeRole } = {}) {
  const router = useRouter();
  const isDesktop = useSyncExternalStore(subscribeShowcase, getShowcaseSnapshot, getServerShowcaseSnapshot);
  const config = getHomeConfig(role);
  const workspace: WorkspaceConfig = workspaceByRole[role];
  const showWorkspaceDetails = role !== "user";
  const hasAttention = config.attention.length > 0;
  const hasOperational = config.operational.some(item => item.count > 0);
  const { isMobile, isExpanded, setSectionExpanded } = useHomeExpansion(role, hasAttention, hasOperational);
  const section = styles.section;
  const half = `${section} ${styles.half}`;

  return (
    <AppShell>
      <Container className="flex flex-1 flex-col py-8 lg:py-10">
        <Grid className="flex-1">
          <div className={`${styles.workspace} col-span-4 min-w-0 md:col-span-8 lg:col-span-7`}>
            <div className="grid grid-cols-6 items-start gap-x-6 gap-y-8 pb-1">
              <div className={`${section} flex flex-col gap-4`}>
                <Greeting {...config.greeting} />
                <div className="self-start">
                  <AIButton size="M" onPress={() => router.push("/crea-ai")}>Crea AI</AIButton>
                </div>
              </div>
              {showWorkspaceDetails && workspace.dashboard && <div className={section}><DashboardAccess action={workspace.dashboard} /></div>}
              {role === "user" && (
                <div className={`${section} ${styles.pairedSections} grid items-start gap-6`}>
                  <WorkspaceActions
                    id="home-quick-actions"
                    title="Create a request"
                    variant={isDesktop ? "desktop" : "compact"}
                    actions={workspace.actions}
                  />
                  {workspace.primary && <WorkspaceList id="home-primary" {...workspace.primary} compact previewLimit={3} />}
                </div>
              )}
              {showWorkspaceDetails && workspace.primary && <div className={section}><WorkspaceList id="home-primary" {...workspace.primary} /></div>}
              {showWorkspaceDetails && hasOperational && config.operationalRole && (
                <div className={hasAttention ? half : section}>
                  <OperationalAttention role={config.operationalRole} items={config.operational}
                    isCollapsible={!isMobile} isExpanded={isExpanded("operational-attention")}
                    onExpandedChange={next => setSectionExpanded("operational-attention", next)} />
                </div>
              )}
              {hasAttention && (
                <div className={showWorkspaceDetails && (hasOperational || workspace.upcoming?.length) ? half : section}>
                  <AttentionPanel items={config.attention} role={role} isCollapsible={!isMobile}
                    isExpanded={isExpanded("need-attention")} onExpandedChange={next => setSectionExpanded("need-attention", next)} />
                </div>
              )}
              {role === "user" && (
                <div className={`${section} ${styles.pairedSections} grid items-start gap-6`}>
                  {workspace.upcoming && workspace.upcoming.length > 0 && (
                    <div className={styles.upcoming}>
                      <WorkspaceList id="home-upcoming" title="Upcoming" items={workspace.upcoming} />
                    </div>
                  )}
                  <WorkspaceList id="home-quick-access" title="Quick Access" items={workspace.access} />
                </div>
              )}
              {showWorkspaceDetails && workspace.upcoming && workspace.upcoming.length > 0 && (
                <div className={hasAttention && !hasOperational ? half : section}>
                  <WorkspaceList id="home-upcoming" title="Upcoming" items={workspace.upcoming} />
                </div>
              )}
              {role !== "user" && <div className={section}><WorkspaceActions id="home-quick-actions" title="Quick Actions" actions={workspace.actions} /></div>}
              {showWorkspaceDetails && <div className={section}><WorkspaceActions id="home-quick-access" title="Quick Access" actions={workspace.access} /></div>}
            </div>
          </div>
          <div className={`hidden min-w-0 lg:col-span-5 lg:block ${style({ backgroundColor: "layer-1" })}`}>
            {isDesktop && (
              <div className={styles.showcase}>
                <AppShowcase role={role} defaultCard={config.defaultCard} />
              </div>
            )}
          </div>
        </Grid>
      </Container>
    </AppShell>
  );
}
