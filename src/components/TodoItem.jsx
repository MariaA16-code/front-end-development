export default function TodoItem({ todo, index, todos, setTodos }) {

  const toggle = () => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const remove = () => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <li
      className="flex justify-between items-center
                 bg-white/80 backdrop-blur-md
                 p-3 rounded-xl shadow
                 transition-all duration-300
                 hover:scale-[1.03] animate-slideUp"
    >
      <span
        onClick={toggle}
        className={`cursor-pointer ${
          todo.completed
            ? "line-through text-green-500"
            : "text-gray-700"
        }`}
      >
        🌸 {todo.text}
      </span>

      <button onClick={remove} className="text-red-400 hover:scale-110">
        🗑️
      </button>
    </li>
  );
}