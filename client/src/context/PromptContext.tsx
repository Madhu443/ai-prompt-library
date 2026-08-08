import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Prompt } from "../types/prompt";

import {
  getAllPrompts,
  createPrompt,
  updatePrompt,
  deletePrompt,
} from "../services/promptService";

interface PromptContextType {
  prompts: Prompt[];
  loading: boolean;

  fetchPrompts: () => Promise<void>;

  addPrompt: (prompt: Prompt) => Promise<void>;

  editPrompt: (
    id: string,
    prompt: Partial<Prompt>
  ) => Promise<void>;

  removePrompt: (id: string) => Promise<void>;

  toggleFavorite: (prompt: Prompt) => Promise<void>;

  togglePinned: (prompt: Prompt) => Promise<void>;
}

const PromptContext = createContext<
  PromptContextType | undefined
>(undefined);

export const PromptProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPrompts = async () => {
    try {
      const data = await getAllPrompts();
      setPrompts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  const addPrompt = async (prompt: Prompt) => {
    await createPrompt(prompt);
    await fetchPrompts();
  };

  const editPrompt = async (
    id: string,
    prompt: Partial<Prompt>
  ) => {
    await updatePrompt(id, prompt);
    await fetchPrompts();
  };

  const removePrompt = async (id: string) => {
    await deletePrompt(id);
    await fetchPrompts();
  };

  const toggleFavorite = async (prompt: Prompt) => {
    if (!prompt._id) return;

    await updatePrompt(prompt._id, {
      favorite: !prompt.favorite,
    });

    await fetchPrompts();
  };

  const togglePinned = async (prompt: Prompt) => {
    if (!prompt._id) return;

    await updatePrompt(prompt._id, {
      pinned: !prompt.pinned,
    });

    await fetchPrompts();
  };

  return (
    <PromptContext.Provider
      value={{
        prompts,
        loading,
        fetchPrompts,
        addPrompt,
        editPrompt,
        removePrompt,
        toggleFavorite,
        togglePinned,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
};

export const usePrompt = () => {
  const context = useContext(PromptContext);

  if (!context) {
    throw new Error(
      "usePrompt must be used inside PromptProvider"
    );
  }

  return context;
};