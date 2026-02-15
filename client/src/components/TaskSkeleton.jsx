const TaskSkeleton = () => {
  return (
    <div className="surface-card p-5">
      <div className="h-5 w-2/5 animate-pulse rounded bg-slate-200" />
      <div className="mt-3 h-4 w-4/5 animate-pulse rounded bg-slate-200" />
      <div className="mt-2 h-4 w-3/5 animate-pulse rounded bg-slate-200" />
      <div className="mt-4 h-9 w-40 animate-pulse rounded-xl bg-slate-200" />
    </div>
  );
};

export default TaskSkeleton;
