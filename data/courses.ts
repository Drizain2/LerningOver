import { Cours } from "@/types";

export const cours: Cours[] = [
    {
        id: 1,
        title: "Développement Web",
        description: "Apprenez les bases du développement front-end avec HTML5 et CSS3.",
        image: "https://static.photos/technology/640x360/4",
        level: "Débutant",
        category: "Développement Web",
        duration: "5 heures",
        isNew: true,
        isPopular: true
    },
    {
        id: 2,
        title: "JavaScript Moderne ES6+",
        description: "Maîtrisez les concepts avancés de JavaScript pour créer des applications dynamiques.",
        image: "https://static.photos/technology/640x360/5",
        level: "Intermédiaire",
        category: "Programmation",
        duration: "10 heures",
        isNew: true,
        isPopular: false
    },
    {
        id: 3,
        title: "Python pour la Data Science",
        description: "Introduction à l'analyse de données avec Python, Pandas et NumPy.",
        image: "https://static.photos/technology/640x360/6",
        level: "Débutant",
        category: "Science des données",
        duration: "8 heures",
        isNew: false,
        isPopular: true
    },
    {
        id: 4,
        title: "React Avancé avec Redux",
        description: "Créez des applications complexes avec React et gérez l'état avec Redux.",
        image: "https://static.photos/technology/640x360/7",
        level: "Avancé",
        category: "Développement Web",
        duration: "12 heures",
        isNew: false,
        isPopular: false
    },
    {
        id: 5,
        title: "Maîtrise de SQL",
        description: "Apprenez à concevoir et interroger des bases de données relationnelles.",
        image: "https://static.photos/technology/640x360/8",
        level: "Intermédiaire",
        category: "Bases de données",
        duration: "6 heures",
        isNew: false,
        isPopular: false
    },
    {
        id: 6,
        title: "Introduction à la Cybersécurité",
        description: "Découvrez les bases de la sécurité informatique et protégez vos systèmes.",
        image: "https://static.photos/technology/640x360/9",
        level: "Débutant",
        category: "Cybersécurité",
        duration: "4 heures",
        isNew: false,
        isPopular: true
    }
]