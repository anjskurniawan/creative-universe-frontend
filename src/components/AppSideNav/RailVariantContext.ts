import { createContext } from "react";
import type { RailItemVariant } from "./RailItem";

export const RailVariantContext = createContext<RailItemVariant | undefined>(undefined);
