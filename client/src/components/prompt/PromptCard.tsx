import type { Prompt } from "../../types/prompt";
import {
  Star,
  Pin,
  Copy,
  Pencil,
  Trash2,
} from "lucide-react";

interface PromptCardProps {
  prompt: Prompt;
  onEdit?: (prompt: Prompt) => void;
  onDelete?: (id: string) => void;
}

const PromptCard = ({
  prompt,
  onEdit,
  onDelete,
}: PromptCardProps) => {
  const copyPrompt = async () => {
    await navigator.clipboard.writeText(prompt.prompt);
    alert("Prompt copied!");
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition duration-300">
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-bold">{prompt.title}</h2>

        <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {prompt.category}
        </span>
      </div>

      <p className="text-gray-600 mt-4">{prompt.prompt}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {prompt.tags.map((tag) => (
          <span
            key={tag}
            className="bg-slate-100 text-slate-700 text-sm px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-end gap-4 mt-5">
        <Star
          size={20}
          className={`cursor-pointer ${
            prompt.favorite
              ? "text-yellow-500 fill-yellow-500"
              : "text-gray-500"
          }`}
        />

        <Pin
          size={20}
          className={`cursor-pointer ${
            prompt.pinned
              ? "text-red-500"
              : "text-gray-500"
          }`}
        />

        <Copy
          size={20}
          className="cursor-pointer text-blue-600"
          onClick={copyPrompt}
        />

        <Pencil
          size={20}
          className="cursor-pointer text-green-600"
          onClick={() => onEdit?.(prompt)}
        />

        <Trash2
          size={20}
          className="cursor-pointer text-red-600"
          onClick={() => {
            if (
              prompt._id &&
              confirm("Delete this prompt?")
            ) {
              onDelete?.(prompt._id);
            }
          }}
        />
      </div>
    </div>
  );
};

export default PromptCard;