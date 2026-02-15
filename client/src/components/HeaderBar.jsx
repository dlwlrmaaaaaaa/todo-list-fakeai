import { Plus, Sparkles } from "lucide-react";

const HeaderBar = ({ onCreateTask }) => {
  return (
    <header className="surface-card subtle-hover mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Workspace</p>
        <h2 className="text-2xl font-bold text-slate-900">Task Dashboard</h2>
        <p className="mt-1 text-sm text-slate-600">Create tasks, track progress, and generate AI action plans.</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={onCreateTask} className="btn-primary gap-2">
          <Plus size={16} />
          New Task
        </button>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          <Sparkles size={14} />
          AI Ready
        </span>
      </div>
    </header>
  );
};

export default HeaderBar;
