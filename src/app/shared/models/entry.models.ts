export type EntryType = "TEXT" | "IMAGE";

export interface EntryDto {
  id: number;
  vaultId: number;
  entryType: EntryType;
  contentText?: string;
  imageUrl?: string;
  tags: string[];
  createdAt: string;
  source: "WHATSAPP" | "DASHBOARD";
}
