import { useCallback, useEffect, useMemo, useState } from "react";
import HeaderBar from "../components/HeaderBar";
import TaskCard from "../components/TaskCard";
import TaskFormModal from "../components/TaskFormModal";
import AISuggestionPanel from "../components/AISuggestionPanel";
import TaskSkeleton from "../components/TaskSkeleton";
import taskService from "../services/taskService";

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [savingTask, setSavingTask] = useState(false);

  const [improvingTaskId, setImprovingTaskId] = useState(null);
  const [activeSuggestion, setActiveSuggestion] = useState(null);

  const loadTasks = useCallback(async () => {
    try {
      setError("");
      const response = await taskService.getTasks();
      setTasks(response.tasks || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const sortedTasks = useMemo(() => {
    const statusOrder = {
      todo: 0,
      "in-progress": 1,
      done: 2,
    };

    return [...tasks].sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
  }, [tasks]);

  const handleCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    setSavingTask(true);

    try {
      if (editingTask) {
        const response = await taskService.updateTask(editingTask.id, payload);
        setTasks((prev) => prev.map((task) => (task.id === editingTask.id ? response.task : task)));
      } else {
        const response = await taskService.createTask(payload);
        setTasks((prev) => [response.task, ...prev]);
      }

      setModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save task.");
    } finally {
      setSavingTask(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await taskService.deleteTask(taskId);
      setTasks((prev) => prev.filter((task) => task.id !== taskId));

      if (activeSuggestion?.taskId === taskId) {
        setActiveSuggestion(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task.");
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      const response = await taskService.updateTask(task.id, {
        title: task.title,
        description: task.description,
        status,
        priority: task.priority,
      });

      setTasks((prev) => prev.map((item) => (item.id === task.id ? response.task : item)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status.");
    }
  };

  const handleImproveTask = async (taskId) => {
    try {
      setImprovingTaskId(taskId);
      const response = await taskService.improveTask(taskId);
      setActiveSuggestion(response.suggestion);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate AI suggestion.");
    } finally {
      setImprovingTaskId(null);
    }
  };

  return (
    <section>
      <HeaderBar onCreateTask={handleCreate} />

      {error ? <p className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          {loading ? (
            <>
              <TaskSkeleton />
              <TaskSkeleton />
              <TaskSkeleton />
            </>
          ) : null}

          {!loading && sortedTasks.length === 0 ? (
            <div className="surface-card p-8 text-center">
              <h3 className="text-lg font-semibold text-slate-900">No tasks yet</h3>
              <p className="mt-2 text-sm text-slate-600">Create your first task and click Improve Task to get AI support.</p>
            </div>
          ) : null}

          {!loading
            ? sortedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                  onImprove={handleImproveTask}
                  improving={improvingTaskId === task.id}
                />
              ))
            : null}
        </div>

        <AISuggestionPanel suggestion={activeSuggestion} onClose={() => setActiveSuggestion(null)} />
      </div>

      <TaskFormModal
        open={modalOpen}
        initialTask={editingTask}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSaveTask}
        submitting={savingTask}
      />
    </section>
  );
};

export default DashboardPage;
