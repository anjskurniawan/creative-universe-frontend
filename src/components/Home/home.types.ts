export type HomeRole = "creative" | "user" | "leader" | "admin";
export type AlternateHomeRole = Exclude<HomeRole, "creative">;
