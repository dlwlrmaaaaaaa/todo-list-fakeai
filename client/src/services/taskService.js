import api from "./api";

const taskService = {
  getTasks: async () => {
    const { data } = await api.get("/tasks");
    return data;
  },

  createTask: async (payload) => {
    const { data } = await api.post("/tasks", payload);
    return data;
  },

  updateTask: async (taskId, payload) => {
    const { data } = await api.put(`/tasks/${taskId}`, payload);
    return data;
  },

  deleteTask: async (taskId) => {
    const { data } = await api.delete(`/tasks/${taskId}`);
    return data;
  },

  improveTask: async (taskId) => {
    const { data } = await api.post(`/tasks/${taskId}/improve`);
    return data;
  },

  getSuggestions: async (taskId) => {
    const { data } = await api.get(`/tasks/${taskId}/suggestions`);
    return data;
  },
};

export default taskService;
