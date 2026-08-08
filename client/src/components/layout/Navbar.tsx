const Navbar = () => {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-8">
      <h1 className="text-2xl font-bold">
        AI Prompt Library
      </h1>

      <div className="flex gap-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Export
        </button>

        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Import
        </button>
      </div>
    </header>
  );
};

export default Navbar;