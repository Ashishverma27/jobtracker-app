import { useEffect, useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDark(!dark);
  };

  return (
    <div className="bg-gray-200 dark:bg-gray-900 px-6 py-4 flex justify-between items-center transition">

      <h1 className="text-xl font-bold text-blue-500">💼 Job Tracker</h1>

      <button
        onClick={toggleTheme}
        className="bg-gray-300 dark:bg-gray-700 px-3 py-1 rounded"
      >
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}