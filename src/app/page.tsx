"use client";

import { useState } from "react";
import { useTodoStore } from "@/zustand/todoStore";

export default function Home() {
  const { todos, addTodo, deleteTodo, toggleTodo, updateTodo } = useTodoStore();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;
    addTodo(title, desc);
    setTitle("");
    setDesc("");
  };

  const handleUpdate = (id: string) => {
    updateTodo(id, editTitle, editDesc);
    setEditId(null);
  };

return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-16 px-4 font-sans selection:bg-indigo-500/30">

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Tasks</h1>
        <p className="text-slate-400 text-sm">Organize your day, perfectly.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl w-full max-w-md space-y-4">
        <input
          className="w-full p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
          placeholder="Add a short description..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button
          onClick={handleAdd}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-200 p-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 active:scale-[0.98]"
        >
          ADD TASK
        </button>
      </div>

      <div className="mt-8 w-full max-w-md space-y-4">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg hover:shadow-xl hover:border-slate-700 transition-all duration-300 group"
          >
            {editId === todo.id ? (
              <div className="space-y-3">
                <input
                  className="w-full p-3 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  className="w-full p-3 rounded-xl bg-slate-950/50 border border-slate-700 text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                />
                <button
                  onClick={() => handleUpdate(todo.id)}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-3 rounded-xl font-medium transition-all duration-200 shadow-lg shadow-emerald-500/20 active:scale-[0.98]"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <>
                <div
                  onClick={() => toggleTodo(todo.id)}
                  className="cursor-pointer text-left group-hover:opacity-90 transition-opacity"
                >
                  <h2
                    className={`text-lg font-semibold tracking-tight transition-all duration-200 ${
                      todo.completed ? "line-through text-slate-500" : "text-slate-100"
                    }`}
                  >
                    {todo.title}
                  </h2>
                  <p className={`text-sm mt-1 ${todo.completed ? "text-slate-600" : "text-slate-400"}`}>
                    {todo.description}
                  </p>
                </div>

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditTitle(todo.title);
                      setEditDesc(todo.description);
                    }}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:border-slate-600 transition-all duration-200 py-2.5 rounded-xl font-medium active:scale-[0.98]"
                  >
                    EDIT
                  </button>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="flex-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 hover:border-rose-500/40 transition-all duration-200 py-2.5 rounded-xl font-medium active:scale-[0.98]"
                  >
                    DELETE
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
