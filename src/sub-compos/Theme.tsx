interface ThemeToggleProps {
  darkmode: boolean;
  setDarkmode: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ThemeToggle({ darkmode, setDarkmode }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={() => setDarkmode((prev) => !prev)}
      aria-label={darkmode ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={darkmode}
      className={`relative inline-flex h-10 w-20 cursor-pointer items-center rounded-full border p-1 transition duration-300 active:scale-95 shadow-[0_0_12px] ${
        darkmode
          ? "border-emerald-300/30 bg-white/10 shadow-emerald-400/20"
          : "border-emerald-700/30 bg-emerald-500/30 shadow-emerald-800/20"
      }`}
    >
      {/* Background Track Icons */}
      <span className="flex w-full items-center justify-between px-1.5 text-xs">
        {/* Sun Icon (Light Mode) */}
        <svg
          className={`h-4 w-4 transition-opacity duration-300 ${
            darkmode ? "text-emerald-200/40" : "text-amber-300"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>

        {/* Moon Icon (Dark Mode) */}
        <svg
          className={`h-4 w-4 transition-opacity duration-300 ${
            darkmode ? "text-emerald-300" : "text-emerald-900/40"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </span>

      {/* Sliding Thumb */}
      <span
        className={`absolute left-1 flex h-8 w-8 items-center justify-center rounded-full shadow-md transition-transform duration-300 ${
          darkmode
            ? "translate-x-10 bg-emerald-400 text-slate-950"
            : "translate-x-0 bg-white text-emerald-700"
        }`}
      >
        {darkmode ? (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        ) : (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </span>
    </button>
  );
}
