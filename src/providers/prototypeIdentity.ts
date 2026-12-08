import type { HomeRole } from "@/components/Home";

const account = {
  name: "Anjas Kurniawan",
  avatarSrc: "https://i.imgur.com/xIe7Wlb.png",
} as const;

const divisions: Record<HomeRole, string> = {
  creative: "Divisi Creative",
  user: "Marketing Division · User",
  leader: "Creative Division · Leader",
  admin: "Administration · Admin",
};

export function getPrototypeIdentity(role: HomeRole = "creative") {
  return { ...account, division: divisions[role] };
}
