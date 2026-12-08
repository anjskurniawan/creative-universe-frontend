import type { HomeRole } from "./home.types";
import { greetingData } from "./home.data";
import { attentionItems, roleAttentionItems } from "./AttentionPanel";
import { operationalItems } from "@/components/OperationalAttention";

export const homeConfig = {
  creative: { greeting: greetingData, attention: attentionItems, layout: "4:8", operationalRole: null },
  user: { greeting: { ...greetingData, division: "Marketing Division · User" }, attention: roleAttentionItems.user, layout: "6:6", operationalRole: null },
  leader: { greeting: { ...greetingData, division: "Creative Division · Leader" }, attention: roleAttentionItems.leader, layout: "4:8", operationalRole: "leader" },
  admin: { greeting: { ...greetingData, division: "Administration · Admin" }, attention: roleAttentionItems.admin, layout: "4:8", operationalRole: "admin" },
} as const;

export function getHomeConfig(role: HomeRole) {
  const config = homeConfig[role];
  return { ...config, operational: config.operationalRole ? operationalItems[config.operationalRole] : [] };
}
