import type { Prompt } from "../../types/prompt";
import PromptCard from "./PromptCard";

interface PromptGridProps {
  prompts: Prompt[];
  onEdit?: (prompt: Prompt) => void;
  onDelete?: (id: string) => void;
}

const PromptGrid = ({
  prompts,
  onEdit,
  onDelete,
}: PromptGridProps) => {
  if (prompts.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-10 text-center text-gray-500">
        No prompts found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {prompts.map((prompt) => (
        <PromptCard
          key={prompt._id}
          prompt={prompt}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default PromptGrid;