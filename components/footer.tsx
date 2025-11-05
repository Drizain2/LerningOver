"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Youtube } from "react-feather";

export default function CustomFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-[#1a202c] text-white px-6 py-16 md:py-20">
            <div className="max-w-6xl mx-auto grid gap-10 md:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                {/* --- À propos --- */}
                <div>
                    <h2 className="text-2xl font-bold mb-3">Learniverse Orbit</h2>
                    <p className="text-gray-400 leading-relaxed mb-4">
                        La plateforme d'apprentissage en ligne qui vous propulse vers la
                        maîtrise des compétences informatiques.
                    </p>

                    {/* Réseaux sociaux */}
                    <div className="flex gap-3 mt-4">
                        <Link
                            href="#"
                            className="bg-white/10 hover:bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center transition"
                        >
                            <Facebook className="w-5 h-5" />
                        </Link>
                        <Link
                            href="#"
                            className="bg-white/10 hover:bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center transition"
                        >
                            <Twitter className="w-5 h-5" />
                        </Link>
                        <Link
                            href="#"
                            className="bg-white/10 hover:bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center transition"
                        >
                            <Linkedin className="w-5 h-5" />
                        </Link>
                        <Link
                            href="#"
                            className="bg-white/10 hover:bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center transition"
                        >
                            <Youtube className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                {/* --- Navigation --- */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Navigation</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="/" className="text-gray-400 hover:text-white transition">
                                Accueil
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses" className="text-gray-400 hover:text-white transition">
                                Cours
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="text-gray-400 hover:text-white transition">
                                À propos
                            </Link>
                        </li>
                        <li>
                            <Link href="/login" className="text-gray-400 hover:text-white transition">
                                Connexion
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* --- Ressources --- */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Ressources</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Documentation
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                FAQ
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Blog
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Support
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* --- Légal --- */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Légal</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Conditions d'utilisation
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Politique de confidentialité
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Cookies
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="text-gray-400 hover:text-white transition">
                                Mentions légales
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* --- Bas du footer --- */}
            <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
                &copy; {year} Learniverse Orbit. Tous droits réservés.
            </div>
        </footer>
    );
}
