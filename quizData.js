const quizData = {
  responses: [
    { id: "q1", answer: "c" },
    { id: "q2", answer: "a" },
    { id: "q3", answer: "b" },
    { id: "q4", answer: "c" },
    { id: "q5", answer: "c" },
    { id: "q6", answer: "b" },
    { id: "q7", answer: "a" },
    { id: "q8", answer: "c" },
    { id: "q9", answer: "b" },
    { id: "q10", answer: "a" },
    { id: "q11", answer: "c" },
    { id: "q12", answer: "b" },
    { id: "q13", answer: "a" },
    { id: "q14", answer: "b" },
    { id: "q15", answer: "c" },
    { id: "q16", answer: "a" },
    { id: "q17", answer: "b" },
    { id: "q18", answer: "c" },
    { id: "q19", answer: "b" },
    { id: "q20", answer: "a" }
  ],
  questions: [
    {
      id: "q1",
      question: "Qui a été couronné empereur le 2 décembre 1804 ?",
      options: [
        { value: "a", label: "Clovis" },
        { value: "b", label: "Abraham Lincoln" },
        { value: "c", label: "Napoleon Bonaparte" }
      ]
    },
    {
      id: "q2",
      question: "Quelle est la date de la déclaration d'indépendance des États-Unis ?",
      options: [
        { value: "a", label: "4 juillet 1776" },
        { value: "b", label: "18 avril 1856" },
        { value: "c", label: "30 juin 1925" }
      ]
    },
    {
      id: "q3",
      question: "Quand a eu lieu la chute de l'Empire romain ?",
      options: [
        { value: "a", label: "15 avant J.-C." },
        { value: "b", label: "476 après J.-C." },
        { value: "c", label: "-740 avant. J.-C." }
      ]
    },
    {
      id: "q4",
      question: "Quelle est la capitale de l'Uruguay ?",
      options: [
        { value: "a", label: "Buenos Aires" },
        { value: "b", label: "Belgrade" },
        { value: "c", label: "Montevideo" }
      ]
    },
    {
      id: "q5",
      question: "Combien d'habitants comptait l'Irlande en 2020 ?",
      options: [
        { value: "a", label: "1,365 Million" },
        { value: "b", label: "21 Millions" },
        { value: "c", label: "4,9 Millions" }
      ]
    },
    {
      id: "q6",
      question: "Quelle planète est surnommée la 'Planète Rouge' ?",
      options: [
        { value: "a", label: "Vénus" },
        { value: "b", label: "Mars" },
        { value: "c", label: "Jupiter" }
      ]
    },
    {
      id: "q7",
      question: "En quelle année a eu lieu la première édition du Tour de France ?",
      options: [
        { value: "a", label: "1903" },
        { value: "b", label: "1920" },
        { value: "c", label: "1895" }
      ]
    },
    {
      id: "q8",
      question: "Quel est le symbole chimique de l'or ?",
      options: [
        { value: "a", label: "Ag" },
        { value: "b", label: "Fe" },
        { value: "c", label: "Au" }
      ]
    },
    {
      id: "q9",
      question: "Quel pays a remporté la Coupe du Monde de football en 2014 ?",
      options: [
        { value: "a", label: "Brésil" },
        { value: "b", label: "Allemagne" },
        { value: "c", label: "Argentine" }
      ]
    },
    {
      id: "q10",
      question: "Qui a écrit 'Les Misérables' ?",
      options: [
        { value: "a", label: "Victor Hugo" },
        { value: "b", label: "Émile Zola" },
        { value: "c", label: "Gustave Flaubert" }
      ]
    },
    {
      id: "q11",
      question: "Quelle est la distance approximative entre la Terre et le Soleil ?",
      options: [
        { value: "a", label: "50 millions de km" },
        { value: "b", label: "384 000 km" },
        { value: "c", label: "150 millions de km" }
      ]
    },
    {
      id: "q12",
      question: "Quel scientifique est à l'origine de la théorie de la relativité ?",
      options: [
        { value: "a", label: "Isaac Newton" },
        { value: "b", label: "Albert Einstein" },
        { value: "c", label: "Marie Curie" }
      ]
    },
    {
      id: "q13",
      question: "Quel est le plus grand océan du monde ?",
      options: [
        { value: "a", label: "Océan Pacifique" },
        { value: "b", label: "Océan Atlantique" },
        { value: "c", label: "Océan Indien" }
      ]
    },
    {
      id: "q14",
      question: "Sous quel pont parisien la Seine coule-t-elle selon Guillaume Apollinaire ?",
      options: [
        { value: "a", label: "Pont Neuf" },
        { value: "b", label: "Pont Mirabeau" },
        { value: "c", label: "Pont des Arts" }
      ]
    },
    {
      id: "q15",
      question: "Quel est l'organe le plus volumineux du corps humain ?",
      options: [
        { value: "a", label: "Le cerveau" },
        { value: "b", label: "Les poumons" },
        { value: "c", label: "La peau" }
      ]
    },
    {
      id: "q16",
      question: "En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?",
      options: [
        { value: "a", label: "1969" },
        { value: "b", label: "1961" },
        { value: "c", label: "1972" }
      ]
    },
    {
      id: "q17",
      question: "Qui a peint la fresque de la Chapelle Sixtine ?",
      options: [
        { value: "a", label: "Léonard de Vinci" },
        { value: "b", label: "Michel-Ange" },
        { value: "c", label: "Raphaël" }
      ]
    },
    {
      id: "q18",
      question: "Quelle est la capitale du Kazakhstan ?",
      options: [
        { value: "a", label: "Almaty" },
        { value: "b", label: "Bichkek" },
        { value: "c", label: "Astana" }
      ]
    },
    {
      id: "q19",
      question: "Combien de cœurs possède une pieuvre ?",
      options: [
        { value: "a", label: "1" },
        { value: "b", label: "3" },
        { value: "c", label: "8" }
      ]
    },
    {
      id: "q20",
      question: "Quel roi de France était surnommé 'Le Roi-Soleil' ?",
      options: [
        { value: "a", label: "Louis XIV" },
        { value: "b", label: "Louis XVI" },
        { value: "c", label: "François Ier" }
      ]
    }
  ]
};

export default quizData;