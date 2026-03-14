"use client";

import { useState } from "react";
import { deleteTodo } from "@/services/todoApi";
import { Edit3, Trash2, Calendar, CheckCircle2, Clock, PlayCircle } from "lucide-react";
import EditModal from "./EditModal";

export default function TodoItem({ todo, refresh }: any) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this task?")) {
      await deleteTodo(todo._id);
      refresh();
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "Completed": return "bg-emerald-50 text-emerald-700 border-emerald-100 icon-emerald-500";
      case "In-Progress": return "bg-amber-50 text-yellow-500 border-amber-100 icon-amber-500";
      default: return "bg-slate-50 text-red-500 border-slate-100 icon-slate-400";
    }
  };

  return (
    <div className="group bg-gray-100 border border-slate-200 p-4 flex items-center justify-between transition-all hover:shadow-md">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1">
          
          <h3 className={`font-bold text-blue-600 transition-all ${todo.status === 'Completed' ? 'line-through opacity-50' : ''}`}>
            {todo.title}
          </h3>
         
        </div>
        <p className="text-gray-800 text-sm line-clamp-1">{todo.description}</p>
      </div>

      <div className="flex items-center gap-2    group-hover:opacity-100 transition-opacity">
         <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full border ${getStatusStyles(todo.status)}`}>
            {todo.status}
          </span>
        <button
          onClick={() => setIsModalOpen(true)}
          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          title="Edit Task"
        >
          <Edit3 className="w-5 h-5" />
        </button>
        <button
          onClick={handleDelete}
          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Delete Task"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {isModalOpen && (
        <EditModal 
          todo={todo} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          refresh={refresh} 
        />
      )}
    </div>
  );
}