import { LogOut, Sparkles, LayoutDashboard } from "lucide-react";

const Sidebar = ({ userName, onLogout }) => {
  return (
    <aside className="surface-card m-4 flex h-[calc(100vh-2rem)] w-full max-w-[260px] flex-col p-4 md:sticky md:top-0">
      <div className="rounded-2xl bg-slate-900 p-4 text-slate-50">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-300">AI Task Assistant</p>
        <h1 className="mt-2 text-lg font-bold">Productivity Hub</h1>
      </div>

      <nav className="mt-6 space-y-2">
        <button
          type="button"
          className="flex w-full items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800"
        >
          <LayoutDashboard size={16} />
          Dashboard
        </button>
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-500">
          <Sparkles size={16} />
          AI Assist Enabled
        </div>
      </nav>

      <div className="mt-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p className="text-xs text-slate-500">Signed in as</p>
        <p className="truncate text-sm font-semibold text-slate-900">{userName}</p>
        <button
          type="button"
          onClick={onLogout}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
