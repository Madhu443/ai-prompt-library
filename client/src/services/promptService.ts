import api from "./api";
import type { Prompt } from "../types/prompt";

export const getAllPrompts = async (): Promise<Prompt[]> => {
  const response = await api.get("/prompts");
  return response.data;
};

export const getPromptById = async (id: string): Promise<Prompt> => {
  const response = await api.get(`/prompts/${id}`);
  return response.data;
};

export const createPrompt = async (
  prompt: Prompt
): Promise<Prompt> => {
  const response = await api.post("/prompts", prompt);
  return response.data;
};

export const updatePrompt = async (
  id: string,
  prompt: Partial<Prompt>
): Promise<Prompt> => {
  const response = await api.put(`/prompts/${id}`, prompt);
  return response.data;
};

export const deletePrompt = async (id: string): Promise<void> => {
  await api.delete(`/prompts/${id}`);
};