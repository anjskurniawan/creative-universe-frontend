import type { ComponentProps } from "react";
import type { SubAppCardData } from "../showcase.types";

export interface SubAppCardProps extends ComponentProps<"div"> {
  app: SubAppCardData;
  decorative?: boolean;
  active?: boolean;
}
