import type { HomeRole } from "@/components/Home";
import { getPrototypeIdentity } from "./prototypeIdentity";

export const departments = ["Marketing", "Human Resources", "Finance", "Operations"];
export const demoPassword = "demo-universe";

export interface DeviceSession {
  id: string;
  device: string;
  browser: string;
  kind: "desktop" | "mobile";
  activeAt: string;
  current?: boolean;
}

const activeDevices: DeviceSession[] = [
  { id: "laptop", device: "MacBook Pro", browser: "Chrome · macOS", kind: "desktop", activeAt: "2026-12-10T02:45:00Z", current: true },
  { id: "phone", device: "iPhone", browser: "Safari · iOS", kind: "mobile", activeAt: "2026-12-09T12:20:00Z" },
  { id: "desktop", device: "Komputer kantor", browser: "Edge · Windows", kind: "desktop", activeAt: "2026-12-08T04:10:00Z" },
];

export interface PrototypeAccount {
  name: string;
  avatarSrc: string | null;
  username: string;
  email: string | null;
  whatsapp: string | null;
  division: string;
  roleLabel: string;
  source: "Doran" | "Lokal";
  devices: DeviceSession[];
}

const roles: Record<HomeRole, { division: string; roleLabel: string }> = {
  user: { division: "Marketing", roleLabel: "User" },
  creative: { division: "Creative", roleLabel: "Creative Agent" },
  leader: { division: "Creative", roleLabel: "Leader" },
  admin: { division: "Administration", roleLabel: "Admin" },
};

export function getPrototypeAccount(role: HomeRole): PrototypeAccount {
  return {
    ...getPrototypeIdentity(role),
    ...roles[role],
    username: role === "admin" ? "admin.demo" : "anjas.kurniawan",
    email: role === "admin" ? null : "user@example.com",
    whatsapp: role === "admin" ? null : "+6281200000100",
    source: role === "admin" ? "Lokal" : "Doran",
    devices: activeDevices,
  };
}

export function getAccountAvatar(name: string, source: string | null) {
  if (source) return source;

  const initials = name.match(/[\p{L}\p{N}]+/gu)?.slice(0, 2)
    .map(word => Array.from(word)[0].toUpperCase()).join("") || "?";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#dedcfb"/><text x="48" y="50" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="600" fill="#30245c">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
