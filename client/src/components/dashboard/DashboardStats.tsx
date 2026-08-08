import DashboardCard from "./DashboardCard";
import type { Prompt } from "../../types/prompt";

interface DashboardStatsProps {
  prompts: Prompt[];
}

const DashboardStats = ({ prompts }: DashboardStatsProps) => {
  const totalPrompts = prompts.length;

  const favoritePrompts = prompts.filter(
    (prompt) => prompt.favorite
  ).length;

  const categories = new Set(
    prompts.map((prompt) => prompt.category)
  ).size;

  const recentPrompts = [...prompts]
    .sort(
      (a, b) =>
        new Date(b.createdAt ?? "").getTime() -
        new Date(a.createdAt ?? "").getTime()
    )
    .slice(0, 5).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <DashboardCard
        title="Total Prompts"
        value={totalPrompts}
        color="bg-blue-600"
      />

      <DashboardCard
        title="Favorites"
        value={favoritePrompts}
        color="bg-pink-600"
      />

      <DashboardCard
        title="Categories"
        value={categories}
        color="bg-green-600"
      />

      <DashboardCard
        title="Recently Added"
        value={recentPrompts}
        color="bg-purple-600"
      />
    </div>
  );
};

export default DashboardStats;