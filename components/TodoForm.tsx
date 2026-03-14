"use client";

import { useState } from "react";
import { createTodo } from "@/services/todoApi";
import { PlusCircle, Loader2 } from "lucide-react";

export default function TodoForm({ refresh }: { refresh: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createTodo({ title, description });
      setTitle("");
      setDescription("");
      refresh();
    } catch (error) {
      console.error("Error adding todo:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col space-y-2.5">
      <div className="space-y-2">
        {/* Title  */}
        <div className="relative group">
          <input
            type="text"
            className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-lg outline-none
                       transition-all duration-200
                       focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10
                       placeholder:text-slate-400 text-slate-700 text-sm font-medium"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <div className="relative">
          <textarea
            rows={2}
            className="w-full px-3 py-2 bg-slate-50/50 border border-slate-200 rounded-lg outline-none
                       transition-all duration-200
                       focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10
                       placeholder:text-slate-400 text-slate-600 text-sm resize-none leading-relaxed"
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      {/* Button */}
      <button
        disabled={issubmitting || !title}
        className="relative overflow-hidden bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200
                   text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg
                   flex items-center justify-center gap-2 transition-all duration-200
                   active:scale-[0.97] disabled:text-slate-400
                   shadow-md shadow-indigo-200 hover:shadow-indigo-300 disabled:shadow-none"
      >
        {issubmitting ? (
          <Loader2 className="w-4 h-4 animate-spin text-white" />
        ) : (
          <>
            <PlusCircle className="w-4 h-4" />
            <span>Add Task</span>
          </>
        )}
      </button>
    </form>
  );
}