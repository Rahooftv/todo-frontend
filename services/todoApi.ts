import { api } from "@/lib/axios";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getTodos = async (page = 1) => {
 
  await delay(1000); 
  
  const res = await api.get(`/todos?page=${page}&limit=5`);
  return res.data;
};



export const createTodo = async (data: {
  title: string;
  description?: string;
}) => {
  const res = await api.post("/todos", data);
  return res.data;
};

export const updateTodo = async (id: string, data: any) => {
  const res = await api.put(`/todos/${id}`, data);
  return res.data;
};

export const deleteTodo = async (id: string) => {
  const res = await api.delete(`/todos/${id}`);
  return res.data;
};  