import { Pencil, Trash2, Sparkles } from "lucide-react";

const statusStyles = {
  todo: "bg-slate-100 text-slate-700",
  "in-progress": "bg-amber-100 text-amber-700",
  done: "bg-emerald-100 text-emerald-700",
};

const priorityStyles = {
  low: "bg-sky-100 text-sky-700",
  medium: "bg-orange-100 text-orange-700",
  high: "bg-rose-100 text-rose-700",
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange, onImprove, improving }) => {
  return (
    <article className="surface-card subtle-hover p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{task.description || "No description provided."}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            aria-label="Edit task"
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-700"
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className={`rounded-full px-2.5 py-1 ${statusStyles[task.status]}`}>{task.status}</span>
        <span className={`rounded-full px-2.5 py-1 ${priorityStyles[task.priority]}`}>{task.priority} priority</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <select
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
          className="input-field max-w-[180px]"
        >
          <option value="todo">todo</option>
          <option value="in-progress">in-progress</option>
          <option value="done">done</option>
        </select>

        <button
          type="button"
          onClick={() => onImprove(task.id)}
          disabled={improving}
          className="btn-secondary gap-2"
        >
          <Sparkles size={15} />
          {improving ? "Generating..." : "Improve Task"}
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
