import { useEffect, useState } from "react";
import Splash from "./components/splash";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setTimeout(() => setShowSplash(false), 2000);
  }, []);

  if (showSplash) return <Splash />;

  return (
    <div className="relative min-h-screen flex flex-col items-center
                    justify-center bg-linear-to-br
                    from-pink-100 via-purple-100 to-blue-100 px-4">

      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-32 h-32
                      bg-pink-200 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40
                      bg-purple-200 rounded-full blur-3xl opacity-50"></div>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-purple-700">
          🌸 My Day Planner
        </h1>
        <p className="text-gray-600 mt-1">
          {new Date().toDateString()}
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start w-full max-w-5xl">

        {/* Left Card */}
        <div className="hidden md:block bg-white/60 backdrop-blur-lg
                        p-4 rounded-2xl shadow-md text-center">
          <h3 className="font-semibold text-purple-600 mb-2">
            🌸 Tip of the Day
          </h3>
          <p className="text-sm text-gray-600">
            Break big tasks into small steps
          </p>
        </div>

        {/* TODO BOX (UNCHANGED LOGIC) */}
        <div className="bg-white/70 backdrop-blur-xl
                        p-6 rounded-2xl shadow-xl animate-fadeIn">
          <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
            ✨ To-Do List
          </h2>

          <TodoInput
            input={input}
            setInput={setInput}
            todos={todos}
            setTodos={setTodos}
          />

          <ul className="space-y-3 mt-4">
            {todos.map((todo, index) => (
              <TodoItem
                key={index}
                todo={todo}
                index={index}
                todos={todos}
                setTodos={setTodos}
              />
            ))}
          </ul>
        </div>

        {/* Right Card */}
        <div className="hidden md:block bg-white/60 backdrop-blur-lg
                        p-4 rounded-2xl shadow-md text-center">
          <h3 className="font-semibold text-purple-600 mb-2">
            🎯 Today’s Focus
          </h3>
          <p className="text-sm text-gray-600">
            Stay consistent ✨
          </p>
        </div>
      </div>

      {/* Bottom Summary */}
      <div className="mt-6 bg-white/70 backdrop-blur-lg
                      p-4 rounded-2xl shadow-md text-center">
        <p className="text-gray-700">
          📋 Total: <b>{todos.length}</b> |
          ✅ Completed: <b>{todos.filter(t => t.completed).length}</b>
        </p>
      </div>
    </div>
  );
}