import { useMemo, useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import DashboardStats from "../components/dashboard/DashboardStats";
import PromptToolbar from "../components/prompt/PromptToolbar";
import PromptGrid from "../components/prompt/PromptGrid";
import PromptModal from "../components/modals/PromptModal";

import { usePrompt } from "../context/PromptContext";
import type { Prompt } from "../types/prompt";

const Dashboard = () => {
  const {
    prompts,
    loading,
    addPrompt,
    removePrompt,
  } = usePrompt();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("latest");

  const categories = useMemo(() => {
    return [...new Set(prompts.map((prompt) => prompt.category))];
  }, [prompts]);

  const filteredPrompts = useMemo(() => {
    let data = [...prompts];

    if (search.trim()) {
      const value = search.toLowerCase();

      data = data.filter(
        (prompt) =>
          prompt.title.toLowerCase().includes(value) ||
          prompt.prompt.toLowerCase().includes(value) ||
          prompt.description.toLowerCase().includes(value) ||
          prompt.tags.some((tag) =>
            tag.toLowerCase().includes(value)
          )
      );
    }

    if (selectedCategory !== "All") {
      data = data.filter(
        (prompt) => prompt.category === selectedCategory
      );
    }

    switch (sort) {
      case "title":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "oldest":
        data.sort(
          (a, b) =>
            new Date(a.createdAt ?? "").getTime() -
            new Date(b.createdAt ?? "").getTime()
        );
        break;

      default:
        data.sort(
          (a, b) =>
            new Date(b.createdAt ?? "").getTime() -
            new Date(a.createdAt ?? "").getTime()
        );
    }

    return data;
  }, [prompts, search, selectedCategory, sort]);

  return (
    <MainLayout>
      <div className="space-y-8">
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <DashboardStats prompts={prompts} />

        <PromptToolbar
          search={search}
          setSearch={setSearch}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sort={sort}
          setSort={setSort}
          onAddPrompt={() => setIsModalOpen(true)}
        />

        {loading ? (
          <div className="text-lg font-medium">
            Loading prompts...
          </div>
        ) : (
          <PromptGrid
            prompts={filteredPrompts}
            onDelete={async (id) => {
              await removePrompt(id);
            }}
            onEdit={(prompt) => {
              alert(
                "Edit feature will be completed next."
              );
              console.log(prompt);
            }}
          />
        )}

        <PromptModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={async (prompt: Prompt) => {
            await addPrompt(prompt);
            setIsModalOpen(false);
          }}
        />
      </div>
    </MainLayout>
  );
};

export default Dashboard;