import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import SortDropdown from "./SortDropdown";

interface PromptToolbarProps {
  search: string;
  setSearch: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  onAddPrompt: () => void;
}

const PromptToolbar = ({
  search,
  setSearch,
  categories,
  selectedCategory,
  setSelectedCategory,
  sort,
  setSort,
  onAddPrompt,
}: PromptToolbarProps) => {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="flex flex-col md:flex-row gap-4 flex-1">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          setSelected={setSelectedCategory}
        />

        <SortDropdown
          sort={sort}
          setSort={setSort}
        />
      </div>

      <button
        onClick={onAddPrompt}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
      >
        + Add Prompt
      </button>
    </div>
  );
};

export default PromptToolbar;