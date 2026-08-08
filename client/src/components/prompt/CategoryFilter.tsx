interface Props {
  categories: string[];
  selected: string;
  setSelected: (value: string) => void;
}

const CategoryFilter = ({
  categories,
  selected,
  setSelected,
}: Props) => {
  return (
    <select
      value={selected}
      onChange={(e) => setSelected(e.target.value)}
      className="border rounded-lg px-4 py-2"
    >
      <option value="All">All Categories</option>

      {categories.map((category) => (
        <option key={category}>
          {category}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;