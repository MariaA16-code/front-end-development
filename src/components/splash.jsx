export default function Splash() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center
                    bg-linear-to-br from-pink-100 via-purple-100 to-blue-100">
      
      <img
        src="/todo.png"
        alt="Todo Logo"
        className="w-24 h-24 animate-bounce mb-4"
      />

      <h1 className="text-3xl font-bold text-purple-700 animate-pulse">
        To-Do App
      </h1>

      <p className="text-gray-600 mt-2">Organize your day ✨</p>
    </div>
  );
}