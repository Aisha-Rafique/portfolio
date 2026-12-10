"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 text-white sm:px-8">
            <div className={`mx-auto flex max-w-[90rem] items-center justify-between rounded-full px-5 py-3 transition-colors duration-300 sm:px-7 ${scrolled ? "border border-white/10 bg-black/90 shadow-lg shadow-black/20 backdrop-blur-xl" : "bg-black/55 backdrop-blur-md"}`}>
                <Link href="/" className="text-lg font-semibold tracking-tight sm:text-xl">
                    Aisha<span className="text-primary">.</span>
                </Link>
                <nav aria-label="Primary navigation">
                    <Link
                        href="mailto:aisharafique04@gmail.com"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                        Get in touch <span aria-hidden="true">↗</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
