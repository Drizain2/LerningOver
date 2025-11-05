"use client"
import Link from "next/link";
import { useState } from "react";
import { Mail, Lock } from "react-feather";

export default function LoginPage() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const SubmitForm = (e: React.FormEvent) => {
        e.preventDefault();
        alert("vos données" + JSON.stringify(formData));
    }
    return (
        <main className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden text-black">
                <div className="bg-primary p-6 text-center">
                    <h1 className="text-2xl font-bold text-white">Connexion à votre compte</h1>
                </div>

                <div className="p-8">
                    <form onSubmit={SubmitForm} id="loginForm" className="space-y-6">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-1">
                                Adresse email
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="text-gray-400" />
                                </div>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300"
                                    placeholder="votre@email.com" />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700 mb-1">
                                Mot de passe
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300"
                                    placeholder="••••••••" />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                                    Se souvenir de moi
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-medium text-primary hover:text-blue-700">
                                    Mot de passe oublié?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center">
                                <i data-feather="log-in" className="mr-2"></i> Se connecter
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Pas encore de compte?
                            <Link href={"/register"}
                                className="font-medium text-primary hover:text-blue-700"
                            >
                                S'inscrire
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}