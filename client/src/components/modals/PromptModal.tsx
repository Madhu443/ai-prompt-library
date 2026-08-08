import PromptForm from "../prompt/PromptForm";
import type { Prompt } from "../../types/prompt";

interface PromptModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (prompt: Prompt) => void;
}

const PromptModal = ({
  open,
  onClose,
  onSave,
}: PromptModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">
            Add New Prompt
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <PromptForm
          onSubmit={(prompt) => {
            onSave(prompt);
            onClose();
          }}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default PromptModal;