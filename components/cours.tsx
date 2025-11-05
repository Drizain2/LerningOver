import { Cours } from "@/types";
import Link from "next/link";
import { ArrowRight, Clock } from "react-feather";
interface CoursCardProps {
    cours: Cours
}
export function CourseCard({ cours }: CoursCardProps) {
    return (
        <div>
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300">
                {/* Course Image */}
                <div className="relative">
                    <img src={cours.image} alt={cours.title} width={640} height={360} className="w-full h-48 object-cover" />
                    {cours.isNew && (<span className="absolute top-2 left-2 bg-primary text-white text-xs font-semibold px-2 py-1 rounded">Nouveau</span>)}
                    {cours.isPopular && (<span className="absolute top-2 left-2 bg-secondary text-gray-900 text-xs font-semibold px-2 py-1 rounded">Populaire</span>)}
                </div>
                <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-primary uppercase">{cours.category}</span>
                        <span className="text-xs bg-light px-2 py-1 rounded text-black">{cours.level}</span>
                    </div>
                    <h3 className="text-xl font-bold my-2 text-black">{cours.title}</h3>
                    <p className="text-gray-600 mb-4">{cours.description}</p>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center">
                            <Clock className="text-gray-400 w-4 h-4 mr-1"/>
                            <span className="text-sm text-gray-500">{cours.duration}</span>
                        </div>
                        <Link href={`/courses/${cours.id}`}
                        className="text-primary font-semibold hover:underline flex items-center"
                        >
                            Voir plus <ArrowRight className="w-4 h-4 ml-1"/>                
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}