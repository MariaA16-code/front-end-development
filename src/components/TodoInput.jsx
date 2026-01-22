export default function TodoInput({ input, setInput, todos, setTodos }) {
  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  };

  return (
    <div className="flex gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a cute task 🌷"
        className="flex-1 p-3 rounded-xl border
                   focus:ring-2 focus:ring-purple-300 outline-none"
      />

      <button
        onClick={addTodo}
        className="bg-purple-400 text-white px-4 rounded-xl
                   hover:bg-purple-500 transition"
      >
        ➕
      </button>
    </div>
  );
}