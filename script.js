const questions = [
    {
        id: 1,
        text: "Au cours du dernier mois combien de fois, avez-vous été dérangé(e) par un évènement inattendu ?",
        reverse: false
    },
    {
        id: 2,
        text: "Au cours du dernier mois combien de fois vous a-t-il semblé difficile de contrôler les choses importantes de votre vie ?",
        reverse: false
    },
    {
        id: 3,
        text: "Au cours du dernier mois combien de fois vous êtes-vous senti(e) nerveux(se) ou stressé(e) ?",
        reverse: false
    },
    {
        id: 4,
        text: "Au cours du dernier mois combien de fois vous êtes-vous senti(e) confiant(e) à prendre en main vos problèmes personnels ?",
        reverse: true
    },
    {
        id: 5,
        text: "Au cours du dernier mois combien de fois avez-vous senti que les choses allaient comme vous le vouliez ?",
        reverse: true
    },
    {
        id: 6,
        text: "Au cours du dernier mois combien de fois avez-vous pensé que vous ne pouviez pas assumer toutes les choses que vous deviez faire ?",
        reverse: false
    },
    {
        id: 7,
        text: "Au cours du dernier mois combien de fois avez-vous été capable de maîtriser votre énervement ?",
        reverse: true
    },
    {
        id: 8,
        text: "Au cours du dernier mois combien de fois avez-vous senti que vous dominiez la situation ?",
        reverse: true
    },
    {
        id: 9,
        text: "Au cours du dernier mois combien de fois vous êtes-vous senti(e) irrité(e) parce que les évènements échappaient à votre contrôle ?",
        reverse: false
    },
    {
        id: 10,
        text: "Au cours du dernier mois combien de fois avez-vous trouvé que les difficultés s’accumulaient à un tel point que vous ne pouviez les contrôler ?",
        reverse: false
    }
];

const options = [
    { value: 0, label: "Jamais" },
    { value: 1, label: "Presque jamais" },
    { value: 2, label: "Parfois" },
    { value: 3, label: "Assez souvent" },
    { value: 4, label: "Souvent" }
];

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("questions-container");
    const form = document.getElementById("pss-form");
    const modal = document.getElementById("result-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const closeModalX = document.getElementById("close-modal-x");

    // Inject questions
    questions.forEach((q, index) => {
        const card = document.createElement("div");
        card.className = "question-card";

        const questionText = document.createElement("div");
        questionText.className = "question-text";
        questionText.textContent = `${index + 1}. ${q.text}`;
        card.appendChild(questionText);

        const optionsDiv = document.createElement("div");
        optionsDiv.className = "options";

        options.forEach(opt => {
            const label = document.createElement("label");
            label.className = "option-label";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = `q${q.id}`;
            input.value = opt.value;
            input.required = true;

            const span = document.createElement("span");
            span.textContent = opt.label;

            label.appendChild(input);
            label.appendChild(span);
            optionsDiv.appendChild(label);
        });

        card.appendChild(optionsDiv);
        container.appendChild(card);
    });

    // Handle form submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let totalScore = 0;
        const formData = new FormData(form);

        questions.forEach(q => {
            let val = parseInt(formData.get(`q${q.id}`));
            
            // Reverse scoring for questions 4, 5, 7, 8
            if (q.reverse) {
                // 0 -> 4, 1 -> 3, 2 -> 2, 3 -> 1, 4 -> 0
                val = 4 - val;
            }
            
            totalScore += val;
        });

        displayResult(totalScore);
    });

    // Handle modal
    closeModalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });
    
    closeModalX.addEventListener("click", () => {
        modal.classList.add("hidden");
    });
});

function displayResult(score) {
    const scoreDisplay = document.getElementById("final-score");
    const levelDisplay = document.getElementById("stress-level");
    const modal = document.getElementById("result-modal");
    const recommendationsContainer = document.getElementById("recommendations-container");

    scoreDisplay.textContent = score;

    levelDisplay.className = "stress-level"; // reset

    const recommendationsData = {
        low: [
            "Pratiquer une activité physique régulière (au moins 30 min/jour) pour stimuler la production d'endorphines.",
            "Maintenir un rythme de sommeil régulier (7 à 9 heures) pour favoriser la récupération neurologique.",
            "Intégrer des pratiques de pleine conscience (mindfulness) ou de méditation dans votre routine.",
            "Consacrer du temps à des loisirs ou des activités créatives pour maintenir un bon équilibre.",
            "Cultiver et entretenir un réseau de soutien social solide (famille, amis)."
        ],
        med: [
            "Pratiquer la relaxation musculaire progressive de Jacobson ou des exercices de respiration profonde (cohérence cardiaque).",
            "Utiliser la restructuration cognitive pour identifier et modifier de manière constructive les pensées anxiogènes.",
            "Améliorer la gestion du temps en fixant des priorités claires et en apprenant à déléguer ou dire « non ».",
            "Fixer des limites claires entre vie professionnelle et personnelle (déconnexion numérique).",
            "Pratiquer l'écriture expressive (tenir un journal) pour structurer et extérioriser vos émotions."
        ],
        high: [
            "Consulter un professionnel de la santé mentale (psychologue ou psychiatre) pour envisager une Thérapie Cognitivo-Comportementale (TCC).",
            "Réduire immédiatement et drastiquement les sources de stress (prendre des jours de congé pour prévenir le burn-out).",
            "Éviter les mécanismes d'adaptation néfastes (surconsommation de caféine, alcool, isolement social).",
            "Pratiquer des techniques de régulation encadrées comme le biofeedback.",
            "Rejoindre des groupes de soutien pour partager vos expériences et briser l'isolement."
        ]
    };

    let levelKey = '';

    if (score >= 0 && score <= 13) {
        levelDisplay.textContent = "Stress Faible";
        levelDisplay.classList.add("level-low");
        levelKey = 'low';
    } else if (score >= 14 && score <= 26) {
        levelDisplay.textContent = "Stress Modéré";
        levelDisplay.classList.add("level-med");
        levelKey = 'med';
    } else if (score >= 27 && score <= 40) {
        levelDisplay.textContent = "Stress Perçu Élevé";
        levelDisplay.classList.add("level-high");
        levelKey = 'high';
    }

    // Render recommendations
    if (levelKey) {
        let svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="reco-icon"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>`;
        
        let htmlContent = `
            <h3>${svgIcon} Recommandations</h3>
            <ul class="reco-list">
                ${recommendationsData[levelKey].map(reco => `<li>${reco}</li>`).join('')}
            </ul>
        `;
        recommendationsContainer.innerHTML = htmlContent;
    } else {
        recommendationsContainer.innerHTML = '';
    }

    modal.classList.remove("hidden");
}