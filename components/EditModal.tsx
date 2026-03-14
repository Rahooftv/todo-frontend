"use client";

import { useState } from "react";
import { updateTodo } from "@/services/todoApi";
import { X, Save } from "lucide-react";

export default function EditModal({ todo, onClose, refresh }: any) {
  const [formData, setFormData] = useState({
    title: todo.title,
    description: todo.description,
    status: todo.status,
  });
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateTodo(todo._id, formData);
      refresh();
      onClose();
    } catch (error) {
      console.error("Update failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
     
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
        onClick={onClose} 
      />
      
      {/* Modal Card  */}
      <div className="relative bg-white w-full max-w-sm rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header  */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-base font-bold text-slate-800">Edit Task</h2>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleUpdate} className="p-4 space-y-3">
          
          {/* Title */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">
              Title
            </label>
            <input
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 transition-all text-sm font-medium"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">
              Description
            </label>
            <textarea
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 transition-all resize-none text-sm"
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">
              Status
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {["Pending", "In-Progress", "Completed"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFormData({ ...formData, status: s })}
                  className={`py-1.5 px-1 text-[10px] font-bold rounded-md border transition-all ${
                    formData.status === s 
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" 
                    : "bg-white border-slate-200 text-slate-500 hover:border-indigo-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-lg transition-all"
            >
              Cancel
            </button>
            <button
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-100 disabled:opacity-70"
            >
              <Save className="w-3.5 h-3.5" />
              {loading ? "..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}