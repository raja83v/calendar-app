import axios from "axios";

const API_BASE = "http://localhost:8080/api"; // Backend API base URL

// Users (Authentication will use user endpoints for now)
export const register = (data) => axios.post(`${API_BASE}/users`, data);
export const login = (data) => {
  // For now, we'll use a simple user lookup by email
  // You can enhance this with proper authentication later
  return axios.get(`${API_BASE}/users`).then(response => {
    const user = response.data.find(u => u.email === data.email);
    if (user) {
      return { data: user };
    } else {
      throw new Error('User not found');
    }
  });
};

// Tasks
export const getTasks = () => axios.get(`${API_BASE}/tasks`);
export const getTasksByUser = (userId) => axios.get(`${API_BASE}/tasks/user/${userId}`);
export const getTaskById = (id) => axios.get(`${API_BASE}/tasks/${id}`);
export const updateTask = (id, data) => axios.put(`${API_BASE}/tasks/${id}`, data);
export const deleteTask = (id) => axios.delete(`${API_BASE}/tasks/${id}`);

// Users
export const getUsers = () => axios.get(`${API_BASE}/users`);
export const getUserById = (id) => axios.get(`${API_BASE}/users/${id}`);
export const createUser = (data) => axios.post(`${API_BASE}/users`, data);
export const updateUser = (id, data) => axios.put(`${API_BASE}/users/${id}`, data);
export const deleteUser = (id) => axios.delete(`${API_BASE}/users/${id}`);

// Reminders
export const getReminders = () => axios.get(`${API_BASE}/reminders`);
export const createReminder = (data) => axios.post(`${API_BASE}/reminders`, data);

export const createTask = (task) => {
  const payload = {
    title: task.task_title || task.title,
    date: task.deadline_date || task.date,
    description: task.description,
    status: task.status || 'PENDING',
    userId: task.userId
  };
  return axios.post(`${API_BASE}/tasks`, payload);
};

