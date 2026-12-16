"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <div
            aria-label="Color theme"
            className="fixed right-3 top-1/2 z-[60] flex -translate-y-1/2 flex-col gap-1 rounded-full border border-foreground/15 bg-chrome/90 p-1 shadow-lg shadow-black/15 backdrop-blur-md sm:right-6"
            role="group"
        >
            <button
                type="button"
                aria-label="Use light mode"
                aria-pressed={theme === "light"}
                onClick={() => setTheme("light")}
                className={`grid size-9 place-items-center rounded-full text-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${theme === "light" ? "bg-primary text-white" : "text-foreground/60 hover:bg-foreground/10 hover:text-foreground"}`}
            >
                <span aria-hidden="true">☼</span>
            </button>
            <button
                type="button"
                aria-label="Use dark mode"
                aria-pressed={theme === "dark"}
                onClick={() => setTheme("dark")}
                className={`grid size-9 place-items-center rounded-full text-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${theme === "dark" ? "bg-primary text-white" : "text-foreground/60 hover:bg-foreground/10 hover:text-foreground"}`}
            >
                <span aria-hidden="true">☾</span>
            </button>
        </div>
    );
}
