import type { HomeRole } from "./home.types";

export interface WorkspaceItem {
  id: string;
  title: string;
  description: string;
  status?: string;
  detail: string;
}

export interface WorkspaceAction {
  id: string;
  title: string;
  description: string;
  href?: "/messages" | "/notifications" | "/crea-ai";
}

export interface WorkspaceConfig {
  primary?: { title: string; items: readonly WorkspaceItem[] };
  upcoming?: readonly WorkspaceItem[];
  dashboard?: WorkspaceAction;
  actions: readonly WorkspaceAction[];
  access: readonly WorkspaceAction[];
}

export type WorkspaceByRole = Record<HomeRole, WorkspaceConfig>;
