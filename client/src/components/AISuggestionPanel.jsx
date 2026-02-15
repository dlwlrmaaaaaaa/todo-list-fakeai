import { Sparkles, ListChecks, Lightbulb } from "lucide-react";

const AISuggestionPanel = ({ suggestion, onClose }) => {
  if (!suggestion) {
    return null;
  }

  return (
    <aside className="surface-card sticky top-4 h-fit p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
            <Sparkles size={14} />
            AI Suggestion
          </p>
          <h3 className="mt-3 text-lg font-bold text-slate-900">{suggestion.suggestedTitle}</h3>
        </div>
        <button type="button" onClick={onClose} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100">
          Close
        </button>
      </div>

      <section className="mt-5">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <ListChecks size={15} />
          Suggested Subtasks
        </h4>
        <ul className="mt-2 space-y-2 text-sm text-slate-600">
          {(suggestion.suggestedSubtasks || []).map((item) => (
            <li key={item} className="rounded-lg bg-slate-50 px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Lightbulb size={15} />
          Productivity Tips
        </h4>
        <ul className="mt-2 space-y-2 text-sm text-slate-600">
          {(suggestion.productivityTips || []).map((tip) => (
            <li key={tip} className="rounded-lg bg-slate-50 px-3 py-2">
              {tip}
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
};

export default AISuggestionPanel;
