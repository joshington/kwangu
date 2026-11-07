

export const LABOUR_SKILLS = [
  "Mason",
  "Plumber",
  "Carpenter",
  "Tile Fixer",
  "Terrazzo Fixer",
  "Supervisor",
] as const;

export type LabourSkill = (typeof LABOUR_SKILLS)[number];

export type MembershipStatus =
  | "paid"
  | "unpaid"
  | "expired";

export type VerificationStatus =
  | "pending"
  | "verified"
  | "rejected";
