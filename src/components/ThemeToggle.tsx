"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    // Icons are switched purely with CSS (`dark:` variant), so the markup is
    // identical on the server and the client and no mounted-state is needed.
    return (
        <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle theme"
        >
            <Moon className="h-5 w-5 text-slate-700 dark:hidden" />
            <Sun className="hidden h-5 w-5 text-yellow-500 dark:block" />
        </button>
    );
}
