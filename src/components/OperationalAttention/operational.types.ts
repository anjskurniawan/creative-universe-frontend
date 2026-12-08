export type OperationalRole = "leader" | "admin";

export interface OperationalItem {
  id: string;
  title: string;
  description: string;
  count: number;
  role: OperationalRole;
}
