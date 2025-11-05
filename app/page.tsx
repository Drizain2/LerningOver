'use client';
import { CourseCard } from "@/components/cours";
import { cours } from "@/data/courses";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, BarChart2, BookOpen, CheckCircle, } from "react-feather";

export default function Home() {
  const features = [
    {
      icon: <BookOpen className="text-primary w-8 h-8" />,
      title: "Cours complets",
      description: "Des programmes structurés couvrant tous les niveaux, du débutant à l'expert."
    },
    {
      icon: <CheckCircle className="text-primary w-8 h-8" />,
      title: "Évaluations interactives",
      description: "Testez vos connaissances avec nos quiz personnalisés et obtenez des feedbacks instantanés."
    },
    {
      icon: <BarChart2 className="text-primary w-8 h-8" />,
      title: "Suivi de progression",
      description: "Visualisez vos améliorations et identifiez les domaines à travailler."
    },

  ]
  const coursePopulare = useMemo(() => {
    return cours.filter((cours) => cours.isPopular)
  }, [cours])
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-primary to-blue-700 text-white py-20 px-4">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Votre voyage d'apprentissage commence ici</h1>
            <p className="text-xl mb-8">Maîtrisez les compétences informatiques avec nos cours interactifs et évaluations personnalisées.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={"/login"}
                className="bg-white text-primary font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition duration-300 text-center"
              >
                Se connecter
              </Link>
              <Link href={"/register"}
                className="bg-secondary text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition duration-300 text-center"
              >
                S'inscrire
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <Image src="https://static.photos/technology/1200x630/42" alt="Apprentissage en ligne" className="rounded-lg shadow-2xl" width={1200} height={630} />
          </div>
        </div>
      </section>

      {/*  Features Section  */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-black">Pourquoi choisir Learniverse Orbit?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                <div className="bg-primary/10 p-3 rounded-full w-max mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Popular Courses Preview */}
      <section className="py-16 px-4 bg-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-black">Nos cours populaires</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursePopulare.map((cours, index) => (
              <CourseCard key={index} cours={cours} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/courses" className="bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300 inline-flex items-center">
              Voir tous les cours <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* <!-- Testimonials --> */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-black">Ce que disent nos apprenants</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <Image src="https://static.photos/people/200x200/1" alt="Marie D." className="w-12 h-12 rounded-full mr-4" width={48} height={48} />
                <div>
                  <h4 className="font-bold text-black">Marie D.</h4>
                  <p className="text-gray-500 text-sm">Étudiante en informatique</p>
                </div>
              </div>
              <p className="text-gray-700">"Les cours sont très bien structurés et les évaluations m'ont vraiment aidé à identifier mes points faibles. Je recommande vivement!"</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <Image src="https://static.photos/people/200x200/2" alt="Jean P." className="w-12 h-12 rounded-full mr-4" width={48} height={48} />
                <div>
                  <h4 className="font-bold text-black">Jean P.</h4>
                  <p className="text-gray-500 text-sm">Développeur autodidacte</p>
                </div>
              </div>
              <p className="text-gray-700">"J'ai pu acquérir des compétences en JavaScript qui m'ont permis de décrocher mon premier emploi dans le web. Merci Learniverse Orbit!"</p>
            </div>
          </div>
        </div>
      </section>

    </div>

  );
}
