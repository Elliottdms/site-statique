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
            <div class="formation">
                <img src="assets/img-course.png" alt="Formation ${f[0]}">
                <p class="prix">15,99 €<del>60 €</del></p>
                <h3>${f[0]}</h3>
                <p>${f[1]}</p>
                <div class="stars">
                    <span data-value="1"><i class="fa-solid fa-star"></i></span>
                    <span data-value="2"><i class="fa-solid fa-star"></i></span>
                    <span data-value="3"><i class="fa-solid fa-star"></i></span>
                    <span data-value="4"><i class="fa-solid fa-star"></i></span>
                    <span data-value="5"><i class="fa-solid fa-star"></i></span>
                </div>
                <p>${f[2]}</p>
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
            <div class="avis-client">
                <img src="${a.photo}" alt="Photo de ${a.nom}">
                <h3>${a.nom}</h3>
                <div class="stars">
                    <span data-value="1"><i class="fa-solid fa-star"></i></span>
                    <span data-value="2"><i class="fa-solid fa-star"></i></span>
                    <span data-value="3"><i class="fa-solid fa-star"></i></span>
                    <span data-value="4"><i class="fa-solid fa-star"></i></span>
                    <span data-value="5"><i class="fa-solid fa-star"></i></span>
                </div>
                <p>${a.commentaire}</p>
            </div>
        `;
    });
}

afficherAvis(avisClients, document.getElementById("liste-avis"));