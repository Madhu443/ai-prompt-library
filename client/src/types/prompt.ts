export interface Prompt {
  _id?: string;
  title: string;
  prompt: string;
  category: string;
  tags: string[];
  description: string;
  favorite: boolean;
  pinned: boolean;
  createdAt?: string;
  updatedAt?: string;
}