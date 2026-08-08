interface Props {
  sort: string;
  setSort: (value: string) => void;
}

const SortDropdown = ({
  sort,
  setSort,
}: Props) => {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="border rounded-lg px-4 py-2"
    >
      <option value="latest">Latest</option>

      <option value="oldest">Oldest</option>

      <option value="title">Title</option>
    </select>
  );
};

export default SortDropdown;