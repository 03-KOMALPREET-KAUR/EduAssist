"use client";

import { useTheme } from "../ThemeProvider";

export default function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <button
      onClick={toggleDarkMode}
      aria-label="Toggle colour theme"
      className={`flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${
        darkMode
          ? "border-[#57515E] bg-[#302D35] text-[#F5F0F7] hover:bg-[#39353F]"
          : "border-[#DED5E3] bg-white text-[#62586A] hover:bg-[#F8F3FA]"
      }`}
    >
      <span>
        {darkMode ? "☀️" : "🌙"}
      </span>

      {darkMode ? "Light mode" : "Dark mode"}
    </button>
  );
}