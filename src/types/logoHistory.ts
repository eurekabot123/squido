export interface LogoHistory {
  id?: number | string;
  prompt?: string;
  imageUrl?: string;
  templateId: string;
  createdAt: string;
  userEmail?: string;
  llmParams?: any;
}
