"use client";

import { useEffect, useState } from "react";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import Pagination from "@/components/Pagination";
import { getTodos } from "@/services/todoApi";

export default function Home() {
  const [todos, setTodos] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

//  Dynamic date 
  const today = new Intl.DateTimeFormat('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  }).format(new Date());

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const data = await getTodos(page);
      setTodos(data.data);
    } catch (error) {
      console.error("Failed to fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [page]);

  return (

    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-50 via-gray-100 to-slate-200 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header Section */}
       <div className="flex justify-end">
        <p className="text-black font-bold text-[10px] uppercase tracking-[0.2em] mb-1">
          {today}
        </p>
      </div>

        
        <section className="bg-white/70 backdrop-blur-md border border-white/40 shadow-xl rounded-2xl p-6 mb-8 transition-all hover:shadow-2xl">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-4">Create New Task</h2>
          <TodoForm refresh={fetchTodos} />
        </section>

        {/* List Section */}
        <section className="relative">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-500 font-medium animate-pulse">Syncing your tasks...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-lg font-bold text-slate-800">Your Schedule</h3>
                <span className="text-xs bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full font-bold">
                  {todos.length} Tasks
                </span>
              </div>
              
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/60 overflow-hidden">
                <TodoList todos={todos} refresh={fetchTodos} />
              </div>
            </div>
          )}
        </section>

        {/* Pagination Footer */}
        <footer className="mt-10 flex justify-center">
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <Pagination page={page} setPage={setPage} />
          </div>
        </footer>
      </div>
    </main>
  );
} 