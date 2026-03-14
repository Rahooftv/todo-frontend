"use client";

import TodoItem from "./TodoItem";
import { ClipboardList } from "lucide-react";

interface TodoListProps {
  todos: any[];
  refresh: () => void;
}

export default function TodoList({ todos, refresh }: TodoListProps) {
  
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="bg-slate-50 p-4 rounded-full mb-4">
          <ClipboardList className="w-10 h-10 text-slate-300" />
        </div>
        <h3 className="text-slate-900 font-bold text-lg">No tasks yet</h3>
        <p className="text-slate-500 text-sm max-w-[200px] mx-auto">
          Deep breaths. Your schedule is clear. Add a task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100/50">
     
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          refresh={refresh}
        />
      ))}
      
    
      <div className="py-2" />
    </div>
  );
}