import { getPrototypeIdentity } from "@/providers/prototypeIdentity";

const identity = getPrototypeIdentity();

export const greetingData = {
  greeting: "Good Morning",
  date: "Monday, 07 December",
  name: identity.name,
  division: identity.division,
} as const;
