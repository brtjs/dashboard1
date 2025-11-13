export type VaultType =
  | "WELLNESS"
  | "LEARNING"
  | "FINANCE"
  | "RELATIONSHIPS"
  | "SPIRITUALITY"
  | "GOALS"
  | "JOURNAL";

export interface VaultDto {
  id: number;
  name: string;
  type: VaultType;
  createdAt: string;
}
