
// formations 

const populaires = [
    ["Parler en public", "Sonia Lefèvre | Coach prise de parole", "Gagnez en aisance et captez votre auditoire"],
    ["Gérer le stress", "Lucie Garnier | Formatrice", "Apprenez à rester serein face aux défis"],
    ["Travailler en équipe", "David Moreau | Expert", "Collaborez efficacement, même à distance"],
    ["Gérer son temps", "Claire Dumas | Coach organisation", "Optimisez vos journées et gagnez en efficacité"]
];

const recentes = [
    ["Mieux communiquer", "Julien Martel | Coach en comm.", "Améliorez vos échanges et votre impact relationnel"],
    ["Maîtriser ses émotions", "Amel Benali | Psy. du travail", "Développez calme et intelligence émotionnelle"],
    ["Résoudre les problèmes", "Thomas Rivière | Expert", "Analysez, décidez et trouvez des solutions durables"],
    ["Leadership positif", "Marc Nguyen | Consultant", "Inspirez, motivez et fédérez votre équipe"]
];

function afficherFormations(formations, conteneur) {
    formations.forEach(f => {
        conteneur.innerHTML += `
            <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col h-full border border-gray-100">
                <img src="assets/img-course.png" alt="Formation ${f[0]}" class="w-full h-52 object-cover">
                <div class="p-6 flex flex-col flex-1">
                    <p class="text-blue-600 font-bold text-lg mb-3">15,99 € <del class="text-gray-400 text-sm ml-2">60 €</del></p>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">${f[0]}</h3>
                    <p class="text-sm text-gray-500 mb-4">${f[1]}</p>
                    <div class="flex text-yellow-400 mb-4">
                        <span data-value="1">★</span>
                        <span data-value="2">★</span>
                        <span data-value="3">★</span>
                        <span data-value="4">★</span>
                        <span data-value="5">★</span>
                    </div>
                    <p class="text-gray-600 text-sm leading-relaxed mt-auto">${f[2]}</p>
                </div>
            </div>
        `;
    });
}

afficherFormations(populaires, document.getElementById("formations-populaires"));
afficherFormations(recentes, document.getElementById("formations-recentes"));

// avis 
const avisClients = [
    {
        nom: "Juliette",
        photo: "assets/juliette.png",
        commentaire: "J’ai trouvé le parcours très bien structuré : vidéos courtes, quizzes pertinents et projets pratiques qui m’ont permis d’appliquer immédiatement les notions. L’interface est claire et la progression est motivante — parfait pour se former en autonomie."
    },
    {
        nom: "Camille",
        photo: "assets/camille.png",
        commentaire: "Bon équilibre entre théorie et pratique. Les chapitres sont détaillés, et le support et les corrections automatiques ont vraiment aidé. Idéal pour démarrer et progresser rapidement."
    }
];

function afficherAvis(avisClients, conteneur) {
    avisClients.forEach(a => {
        conteneur.innerHTML += `
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full">
                <img src="${a.photo}" alt="Photo de ${a.nom}" class="w-16 h-16 rounded-full object-cover mb-4">
                <h3 class="text-xl font-bold text-gray-900 mb-3">${a.nom}</h3>
                <div class="flex text-yellow-400 mb-4">
                    <span data-value="1">★</span>
                    <span data-value="2">★</span>
                    <span data-value="3">★</span>
                    <span data-value="4">★</span>
                    <span data-value="5">★</span>
                </div>
                <p class="text-gray-600 text-sm leading-relaxed">${a.commentaire}</p>
            </div>
        `;
    });
}

afficherAvis(avisClients, document.getElementById("liste-avis"));
