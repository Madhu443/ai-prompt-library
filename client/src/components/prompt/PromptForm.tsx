import { useState } from "react";
import type { Prompt } from "../../types/prompt";

interface PromptFormProps {
  onSubmit: (prompt: Prompt) => void;
  onCancel: () => void;
}

const PromptForm = ({
  onSubmit,
  onCancel,
}: PromptFormProps) => {
  const [title, setTitle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      title,
      prompt,
      category,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      description,
      favorite: false,
      pinned: false,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input
        className="w-full border rounded-lg p-3"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="w-full border rounded-lg p-3 h-36"
        placeholder="Prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        required
      />

      <select
  className="w-full border rounded-lg p-3"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  required
>
  <option value="">Select Category</option>
  <option value="Coding">Coding</option>
  <option value="Marketing">Marketing</option>
  <option value="Content Writing">Content Writing</option>
  <option value="Email">Email</option>
  <option value="Resume">Resume</option>
  <option value="SQL">SQL</option>
  <option value="Design">Design</option>
  <option value="Social Media">Social Media</option>
  <option value="Productivity">Productivity</option>
  <option value="Others">Others</option>
</select>

      <input
        className="w-full border rounded-lg p-3"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <textarea
        className="w-full border rounded-lg p-3"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 rounded-lg border"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white"
        >
          Save Prompt
        </button>
      </div>
    </form>
  );
};

export default PromptForm;