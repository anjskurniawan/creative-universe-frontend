export type HomeRole = "creative" | "user" | "leader" | "admin";
export type AlternateHomeRole = Exclude<HomeRole, "creative">;

export type HomeSection = "need-attention" | "operational-attention" | "crea-ai";
