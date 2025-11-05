"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Home, BookOpen, Info } from "react-feather";
import { usePathname } from "next/navigation";

export default function CustomHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center text-2xl font-bold text-primary">
                    Learniverse Orbit
                </Link>

                {/* Menu mobile */}
                <button
                    className="md:hidden text-gray-700 hover:text-primary transition"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>

                {/* Navigation */}
                <nav
                    className={`${menuOpen
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-[150%] opacity-0 md:opacity-100 md:translate-y-0"
                        } fixed md:static top-[70px] left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none transition-transform duration-300 ease-in-out`}
                >
                    <ul className="flex flex-col md:flex-row items-start md:items-center md:gap-8 gap-4 p-4 md:p-0">
                        <li>
                            <Link
                                href="/"
                                className={`flex items-center gap-2 text-gray-700 font-medium hover:text-primary transition ${isActive("/") ? "text-primary" : ""}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                <Home className="w-5 h-5" />
                                Accueil
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/courses"
                                className={`flex items-center gap-2 text-gray-700 font-medium hover:text-primary transition ${isActive("/courses") ? "text-primary" : ""}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                <BookOpen className="w-5 h-5" />
                                Cours
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/about"
                                className={`flex items-center gap-2 text-gray-700 font-medium hover:text-primary transition ${isActive("/about") ? "text-primary" : ""}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                <Info className="w-5 h-5" />
                                À propos
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Actions utilisateur */}
                <div className="hidden md:flex gap-4">
                    <Link
                        href="/login"
                        className="border border-primary text-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition"
                    >
                        Connexion
                    </Link>
                    <Link
                        href="/register"
                        className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
                    >
                        Inscription
                    </Link>
                </div>
            </div>
        </header>
    );
}
