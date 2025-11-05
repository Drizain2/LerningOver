"use client"
import { CourseCard } from "@/components/cours";
import { cours } from "@/data/courses";
import { useMemo } from "react";
import { ChevronLeft, ChevronRight, Search } from "react-feather";


export default function CoursPage() {
    const filterCourses = useMemo(() => { return cours }, [])
    return (
        <main className="min-h-screen  bg-gray-50 ">
            {/* Hero Section */}
            <section className="bg-linear-to-r from-primary to-blue-700 text-white pt-24 pb-12 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 ">Explorez nos cours</h1>
                    <p className="text-xl opacity-90">Découvrez notre sélection de cours conçus pour vous aider à maîtriser les compétences informatiques essentielles.</p>
                </div>
            </section>
            <div className="max-w-7xl mx-auto px-4 -mt-8 mb-8">
                {/* Searche and Filter */}
                <div className="bg-white p-6 rounded-xl shadow-md mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="text-gray-400" />
                            </div>
                            <input
                                type="text"
                                // value={searchTerm}
                                // onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Rechercher un cours..."
                                className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300 text-gray-950"
                            />
                        </div>

                        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300 text-black">
                            <option value="">Toutes les catégories</option>
                            <option value="web">Développement Web</option>
                            <option value="programming">Programmation</option>
                            <option value="data">Science des données</option>
                            <option value="cyber">Cybersécurité</option>
                        </select>

                        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300 text-black">
                            <option value="">Tous les niveaux</option>
                            <option value="beginner">Débutant</option>
                            <option value="intermediate">Intermédiaire</option>
                            <option value="advanced">Avancé</option>
                        </select>
                    </div>
                </div>

                {/* Cours Grid*/}
                <div className="max-w-7xl mx-auto px-4 pb-12">

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filterCourses.map((course) => (<CourseCard key={course.id} cours={course} />))}
                    </div>
                </div>

                {/* pagination */}
                <div className="flex justify-center mt-12">
                    <nav className="flex items-center gap-1">
                        <button className="px-3 py-1 rounded border border-gray-300 text-gray-500 hover:bg-gray-100">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button className="px-3 py-1 rounded bg-primary text-white">1</button>
                        <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-100">2</button>
                        <button className="px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-100">3</button>
                        <button className="px-3 py-1 rounded border border-gray-300 text-gray-500 hover:bg-gray-100">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </nav>
                </div>
            </div>
        </main>
    )
}