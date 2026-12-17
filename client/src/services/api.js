import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getTransactions = async (params = {}) => {
  const res = await api.get("/transactions", { params });
  return res.data;
};

export const getSummary = async (params = {}) => {
  const res = await api.get("/transactions/summary", { params });
  return res.data;
};

export const createTransaction = async (payload) => {
  const res = await api.post("/transactions", payload);
  return res.data;
};

export const updateTransaction = async (id, payload) => {
  const res = await api.put(`/transactions/${id}`, payload);
  return res.data;
};

export const deleteTransaction = async (id) => {
  const res = await api.delete(`/transactions/${id}`);
  return res.data;
};

export const getCategories = async () => {
  const res = await api.get("/categories");
  return res.data;
};

export const getApiErrorMessage = (error, fallback = "Something went wrong") => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.request) return "Unable to connect to server. Please check if backend is running.";
  return error?.message || fallback;
};

export default api;
