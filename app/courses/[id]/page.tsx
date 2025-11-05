import { cours } from "@/data/courses";
import { log } from "console";
import Image from "next/image";
import { useMemo } from "react";
import { Clock, BookOpen, Layers, Star, Zap } from "react-feather";
type Props = {
    params: Promise<{ id: number }>
}
export default async function CourseDetailPage({ params }: Props) {
    const { id } = await params
    const localCours = cours.find((cours) => cours.id === Number(id))
    const similarCourses = cours.sort(() => Math.random() - 0.5).slice(0, 3)

    if (!localCours) {
        return <div>Course not found</div>
    }

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Bannière du cours */}

            <section className="relative w-full h-72">
                <Image
                    src={localCours.image}
                    alt={localCours.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
                        {localCours.title}
                    </h1>
                </div>
            </section>

            {/* Informations principales */}
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                            <span className="uppercase text-primary font-semibold">
                                {localCours.category}
                            </span>
                            <span>•</span>
                            <span className="bg-gray-100 px-3 py-1 rounded-md">
                                {localCours.level}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                <Clock size={16} /> {localCours.duration}
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold mb-6 text-gray-900">
                            {localCours.title}
                        </h2>

                        <p className="text-gray-700 leading-relaxed mb-6">
                            {localCours.description}
                        </p>

                        <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                            S’inscrire au cours
                        </button>
                    </div>

                    {/* Détails du cours */}
                    <aside className="bg-white rounded-xl shadow-md p-6 space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Détails du cours
                        </h3>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center gap-2">
                                <BookOpen size={18} className="text-primary" />
                                15 leçons
                            </li>
                            <li className="flex items-center gap-2">
                                <Clock size={18} className="text-primary" />
                                {localCours.duration} de contenu
                            </li>
                            <li className="flex items-center gap-2">
                                <Layers size={18} className="text-primary" />
                                {localCours.level}
                            </li>
                            {
                                localCours.isNew && <li className="flex items-center gap-2">
                                    <Zap size={18} className="text-primary" />
                                    Nouveau
                                </li>
                            }
                            {
                                localCours.isPopular && <li className="flex items-center gap-2">
                                    <Star size={18} className="text-primary" />
                                    Populaire
                                </li>
                            }
                        </ul>
                    </aside>
                </div>

                {/* Cours similaires  afficherons ici les cours de la même categorie*/}
                <section className="mt-16 text-gray-950">
                    <h3 className="text-2xl font-bold mb-6 text-gray-900">
                        Cours similaires
                    </h3>

                    <div className="grid md:grid-cols-3 gap-6">
                        {similarCourses.map((course) => (
                            <div
                                key={course.title}
                                className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
                            >
                                <div className="relative h-40">
                                    <Image
                                        src={course.image}
                                        alt={course.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-4">
                                    <p className="text-sm text-primary font-semibold uppercase mb-1">
                                        {course.category}
                                    </p>
                                    <h4 className="text-lg font-semibold mb-2">
                                        {course.title}
                                    </h4>
                                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-md">
                                        {course.level}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
