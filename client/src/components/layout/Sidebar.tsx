import { LayoutDashboard, FileText } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-10">
        AI Prompt
      </h2>

      <nav className="space-y-4">
        <button className="flex items-center gap-3 w-full rounded-lg p-3 bg-slate-800 hover:bg-slate-700 transition">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

        <button className="flex items-center gap-3 w-full rounded-lg p-3 hover:bg-slate-700 transition">
          <FileText size={20} />
          <span>Prompts</span>
        </button>
      </nav>
    </aside>
  );
};


export default Sidebar;