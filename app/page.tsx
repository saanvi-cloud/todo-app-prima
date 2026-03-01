"use client";

import { useEffect, useState } from "react";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;

    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTodos();
  };

  const toggleTodo = async (id: string) => {
    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
    });
    fetchTodos();
  };

  const deleteTodo = async (id: string) => {
    await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });
    fetchTodos();
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">
        Simple To-Do App
      </h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 rounded w-64"
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <div className="w-full max-w-md">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex justify-between items-center border p-3 mb-2 rounded"
          >
            <span
              className={
                todo.completed
                  ? "line-through text-gray-500"
                  : ""
              }
            >
              {todo.title}
            </span>

            <div className="flex gap-3">
              <button
                onClick={() => toggleTodo(todo.id)}
                className="text-green-600"
              >
                ✓
              </button>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-600"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}