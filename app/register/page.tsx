"use client"
import Link from "next/link";
import { useState } from "react";
import { User, Mail, Lock, UserPlus, Eye, EyeOff } from "react-feather";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setshowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
        status: ""
    })
    const SubmitForm = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert('Les mots de passe ne correspondent pas !');
            return;
        }
        alert("vos données" + JSON.stringify(formData));
    }
    return (
        <main className="min-h-screen flex items-center justify-center py-12 px-4 bg-gray-50">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden text-black">
                <div className="bg-primary p-6 text-center">
                    <h1 className="text-2xl font-bold text-white">Créer un compte</h1>
                </div>

                <div className="p-8">
                    <form onSubmit={SubmitForm} id="registerForm" className="space-y-6">
                        <div>
                            <label
                                htmlFor="fullname"
                                className="block text-sm font-medium text-gray-700 mb-1">
                                Nom complet
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    id="fullname"
                                    name="fullname"
                                    required
                                    value={formData.fullname}
                                    onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                                    className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300"
                                    placeholder="Jean Dupont" />
                            </div>
                        </div>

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
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300"
                                    placeholder="••••••••" />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            <p className="mt-1 text-xs text-gray-500">Minimum 8 caractères</p>
                        </div>

                        <div>
                            <label
                                htmlFor="confirm-password"
                                className="block text-sm font-medium text-gray-700 mb-1">
                                Confirmez le mot de passe
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="text-gray-400" />
                                </div>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirm-password"
                                    name="confirm-password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300"
                                    placeholder="••••••••" />
                                <button
                                    type="button"
                                    onClick={() => setshowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="user-type"
                                className="block text-sm font-medium text-gray-700 mb-1">
                                Vous êtes
                            </label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                id="user-type"
                                name="user-type"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300">
                                <option value="" disabled>Sélectionnez votre profil</option>
                                <option value="student">Élève</option>
                                <option value="college">Étudiant</option>
                                <option value="individual">Individu</option>
                            </select>
                        </div>

                        <div className="flex items-center">
                            <input id="terms" name="terms" type="checkbox" required
                                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
                            <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                                J'accepte les <a href="#" className="text-primary hover:underline">conditions d'utilisation</a>
                            </label>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center">
                                <UserPlus className="mr-2" /> S'inscrire
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Vous avez déjà un compte?
                            <Link href={"/login"}
                                className="font-medium text-primary hover:text-blue-700"
                            >
                                Se connecter
                            </Link>

                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}