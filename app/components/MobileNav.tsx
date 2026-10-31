"use client";

import { useState } from "react";

const links = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
];

export default function MobileNav() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 border-b border-emerald-900/50 bg-[#050907]/95 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-5">

                {/* Logo */}
                <a
                    href="#home"
                    aria-label="Apna Shanipaba - Home"
                    onClick={() => setMenuOpen(false)}
                    className="group relative inline-flex items-center justify-center"
                >
                    <span className="absolute inset-0 rounded-xl bg-emerald-400/10 blur-md transition group-hover:bg-emerald-400/20" />

                    <span className="relative flex h-11 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-[#08110c] text-xl font-black tracking-tighter text-white transition group-hover:border-emerald-400">
            A<span className="-ml-1 text-emerald-400">S</span>
            <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-5 text-sm text-gray-300 md:flex">
                    {links.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="transition hover:text-emerald-400"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={
                        menuOpen ? "Close navigation menu" : "Open navigation menu"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 text-emerald-400 transition hover:bg-emerald-400/10 md:hidden"
                >
                    {menuOpen ? (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-emerald-900/50 bg-[#050907] px-4 py-3 md:hidden"
                >
                    <div className="mx-auto flex max-w-6xl flex-col">
                        {links.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-emerald-400/10 hover:text-emerald-400"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}