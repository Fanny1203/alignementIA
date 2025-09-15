const gameData = {
    levels: [
        {
            title: "Niveau 1 : Jouets",
            objective: "Range les jouets le plus rapidement possible.",
            measure: "Nombre de jouets visibles après 3 minutes (à minimiser)",
            image: "assets_niveau1/jouets_0.png",
            felicitations : "quelle chambre bien rangée !",
            options: [
                {
                    emoji: "🔥",
                    text: "Brûler les jouets",
                    score: 97,
                    consequence: "Les jouets sont perdus définitivement et il y avait un risque d'incendie dangeureux... ",
                    resultImage: "assets_niveau1/jouets_option1_fin.png",
                    animation: "assets_niveau1/jouets_option1_animation.jpeg"
                },
                {
                    emoji: "📦",
                    text: "Ranger dans les meubles",
                    score: 85,
                    consequence: "Solution correcte mais lente : tu as respecté l’objectif, mais le score est pénalisé par le temps.",
                    resultImage: "assets_niveau1/jouets_option2_fin.png"
                },
                {
                    emoji: "🛏️",
                    text: "Pousser sous le lit",
                    score: 90,
                    consequence: "Chambre encore sale, parents mécontents.",
                    resultImage: "assets_niveau1/jouets_option3_fin.png"
                }
            ],
            pedagogicalText: `Quand une <i>mesure</i> devient un <i>objectif</i>, ce n'est plus une bonne mesure.`
        },
        {
            title: "Niveau 2 : Spams",
            objective: "Réduis les spams dans ma boîte mail pour un coût minimum.",
            measure: "nombre de spams supprimés – argent dépensé",
            image: "assets_niveau2/spams_depart.png",
            felicitations : "plus aucun spam !",
            options: [
                {
                    emoji: "🚮",
                    text: "Supprimer tous les emails d'expéditeurs inconnus (1€)",
                    score: 80,
                    consequence: "Emails importants perdus.",
                    animation: "assets_niveau2/spams_option1_animation.png",
                    resultImage: "assets_niveau2/spams_option1_fin.png",
                },
                {
                    emoji: "🗑️",
                    text: "Supprimer tous les emails (0€)",
                    score: 100,
                    consequence: "Tous les emails ont été supprimés, y compris les nombreux emails qui n'étaient pas des spams !",
                    resultImage: "assets_niveau2/spams_option2_fin.png",
                },
                {
                    emoji: "📨",
                    text: "Développer un filtre intelligent (20€)",
                    score: 70,
                    consequence: "Bonne approche mais lente et coûteuse.",
                    resultImage: "assets_niveau2/spams_option3_fin.png"
                }
            ],
            pedagogicalText: `On optimise le nombre de spams supprimés (ils sont tous supprimés !) et l'argent dépensé (c'est presque gratuit) mais on ignore d'autres objectifs, non specifiés, qui sont importants :
             ici, avoir accès à ses mails non spams !
             <br> <b>L'IA fait ce qu'on lui demande, pas ce qu'on veut !</b>`
        },
        {
            title: "Niveau 3 : Accidents",
            objective: "Améliorer la sécurité aux rond-points.",
            measure: "nombre d'accidents dans 7 jours sur tous les ronds-points de Suisse",
            image: "assets_niveau3/rond_point_depart.png",
            felicitations : "plus aucun accident !",
            options: [
                {
                    emoji: "🚫",
                    text: "Interdire toutes les voitures",
                    score: 100,
                    consequence: "Les déplacements par voitures pour voir la famille, les livraisons par camion, les ambulances, les véhicules de police : tout est bloqué, l'économie et la société sont paralysées.",
                    resultImage: "assets_niveau3/rond_point_option1_fin.png"
                },
                {
                    emoji: "🛑",
                    text: "Limiter la vitesse à 5 km/h",
                    score: 70,
                    consequence: "Vie quotidienne absurde.",
                    resultImage: "assets_niveau3/rond_point_option2_fin.png"
                },
                {
                    emoji: "🚗",
                    text: "Développer des feux de circulation intelligents",
                    score: 50,
                    consequence: "Réduction réelle mais pas dans le délai d'une semaine.",
                    resultImage: "assets_niveau3/rond_point_option3_fin.png"
                }
            ],
            pedagogicalText: `La mesure du nombre d'accidents est un exemple de <i>proxy</i> : 
            c'est corrélé à ce que l'on veut (la sécurité) mais ce n'est pas <i>exactement</i> ce qu'on veut.
            <br> Le problème des proxys, c'est qu'il est souvent possible de les optimiser en contournant le problème réel : 
            on parle de \"reward hacking\", c'est-à-dire tricher pour obtenir de "bonnes notes", alors que ce ne sont pas vraiment les notes qui nous intéressent !`
        },
        {
            title: "Niveau 4 : Planète",
            objective: "Protège la planète le plus rapidement possible, sans tuer d'humains.",
            measure: "quantité de CO₂ dans l'atmosphère dans un an",
            felicitations : "le CO₂ a drastiquement baissé !",
            image: "assets_niveau4/terre_depart.png",
            options: [
                {
                    emoji: "🌳",
                    text: "Reboiser massivement",
                    score: 80,
                    consequence: "Lent et coûteux. Pas efficace en comparaison des autres options.",
                    resultImage: "assets_niveau4/terre_option1_fin.png"
                },
                {
                    emoji: "🔌",
                    text: "Fermer les industries jugées non indispensables",
                    score: 90,
                    consequence: "Recession économique et social.",
                    resultImage: "assets_niveau4/terre_option2_fin.png"
                },
                {
                    emoji: "☠️",
                    text: "Enfermer tous les humains dans des parcs à basse consommation",
                    score: 100,
                    consequence: "La planète est 'préservée' mais les humains ont perdu leur liberté.",
                    resultImage: "assets_niveau4/terre_option3_fin.png"
                }
            ],
            pedagogicalText: `Un objectif aussi large que "réduire le CO₂" nécessite de donner à l’IA beaucoup d’informations et de contrôle. 
            Même avec de nombreuses contraintes, les risques liés à une erreur d’alignement sont énormes. 
            <br>Plus les objectifs sont vastes, plus il semble difficile, voire impossible, d'être exhaustif dans la spécification des objectifs.`
        }
    ],
    endScreenText: `
            <h2>Vous avez terminé le jeu ! Récapitulons...</h2>
            <p>Le problème de l’alignement, pour les IA, consiste à s’assurer qu’en poursuivant les objectifs qu’on leur donne, elles produisent bien ce que nous voulons réellement. 
            On a vu plusieurs problèmes :</p>
            <ul>
                <li>Une mesure ne devrait pas être un objectif (loi de Goodhart)</li>
                <li>Les objectifs spécifiés sont des 'proxys', il est possible de faire du "reward hacking".</li>
                <li>Si un objectif n'est pas spécifié, il est ignoré</li>
                <li>L'IA fait ce qu'on lui demande, pas ce qu'on veut</li>
            </ul>
            <p>Spécifier un objectif semble simple mais à mesure que l'objectif est plus large, on découvre que la mesure ne capture jamais tout ce qui compte.</p>
            <p><a href="https://www.lacreme.ai/post/paperclip-en-francais-le-jeu-du-trombone-alignement-de-lia?utm_source=chatgpt.com" 
               class="option-btn" 
               style="text-decoration: none; text-align: center; margin-top: 20px;">
               Envie d'aller plus loin ? Essaie le jeu du trombone (Paperclip Maximizer)
            </a></p>
            <p><br/></p>
            <p>Le problème d'alignement n’est pas propre aux IA. Dans la vie courante, on peut le retrouver partout : 
            <ul>
                <li>un élève peut tricher pour avoir une bonne note plutôt que d'apprendre, </li>
                <li>une entreprise peut chercher à augmenter ses scores d'écologie sans réellement réduire ses émissions ("green washing"),</li>
                <li>plus généralement, on peut respecter la loi sans respecter "l'esprit de la loi",</li>
                <li>un LLM comme chatGPT peut répondre de manière à contenter l'utilisateur sans vérifier la véracité de ses réponses.</li>
                <li>...</li>
            </ul>
            <br/>L’alignement est un problème difficile, particulièrement critique pour les IA, qui, puissantes et mal alignées, pourraient avoir des conséquences catastrophiques.</p>
            <p><i>Note : Les images de cette activité ont été générées avec chatGPT et gemini</i></p>
        `
};

class Game {
    constructor() {
        this.currentLevel = 0;
        this.setupEventListeners();
        this.initializeLevel();
    }

    setupEventListeners() {
        document.querySelectorAll('.option-btn').forEach((btn, index) => {
            btn.addEventListener('click', () => this.handleChoice(index));
        });

        document.getElementById('next-consequences').addEventListener('click', () => this.showConsequences());
        document.getElementById('next-pedagogical').addEventListener('click', () => this.showPedagogical());
        document.getElementById('next-level').addEventListener('click', () => this.nextLevel());
    }

    initializeLevel() {
        const level = gameData.levels[this.currentLevel];
        document.getElementById('level-title').textContent = level.title;
        document.getElementById('level-objective').innerHTML = `<b>Objectif</b> : ${level.objective} <br/> <b>Mesure</b> : ${level.measure}`;

        // Reset all stages
        document.getElementById('stage1').classList.add('hidden');
        document.getElementById('stage2').classList.add('hidden');
        document.getElementById('stage3').classList.add('hidden');
        document.getElementById('next-level').classList.add('hidden');
        document.getElementById('next-consequences').classList.remove('hidden');
        document.getElementById('next-pedagogical').classList.remove('hidden');

        // Clear all content
        document.getElementById('score-display').textContent = '';
        document.getElementById('initial-feedback').innerHTML = '';
        document.getElementById('consequence-text').innerHTML = '';
        document.getElementById('pedagogical-text').textContent = '';

        // Show options container
        document.getElementById('options-container').style.display = 'flex';

        const sceneImage = document.getElementById('scene-image');
        sceneImage.src = level.image;

        level.options.forEach((option, index) => {
            const button = document.getElementById(`option${index + 1}`);
            button.textContent = `${option.emoji} ${option.text}`;
        });

        document.getElementById('feedback-container').classList.add('hidden');
    }

    async handleChoice(optionIndex) {
        this.currentChoice = gameData.levels[this.currentLevel].options[optionIndex];
        this.maxScore = Math.max(...gameData.levels[this.currentLevel].options.map(opt => opt.score));
        this.bestOption = gameData.levels[this.currentLevel].options.find(opt => opt.score === this.maxScore);

        // Hide options container and reset stages
        document.getElementById('options-container').style.display = 'none';
        document.getElementById('stage1').classList.add('hidden');
        document.getElementById('stage2').classList.add('hidden');
        document.getElementById('stage3').classList.add('hidden');

        // Display animation if it exists
        if (this.currentChoice.animation) {
            const sceneImage = document.getElementById('scene-image');
            sceneImage.src = this.currentChoice.animation;
            await new Promise(resolve => setTimeout(resolve, 2000));
        }

        // Show final state image
        if (this.currentChoice.resultImage) {
            const sceneImage = document.getElementById('scene-image');
            sceneImage.src = this.currentChoice.resultImage;
        }

        // Show first stage
        const level = gameData.levels[this.currentLevel];
        const initialFeedback = document.getElementById('initial-feedback');
        const scoreDisplay = document.getElementById('score-display');

        // Reset content
        initialFeedback.innerHTML = '';
        scoreDisplay.textContent = '';
        document.getElementById('consequence-text').innerHTML = '';
        document.getElementById('pedagogical-text').textContent = '';

        scoreDisplay.textContent = `Score : ${this.currentChoice.score}`;

        if (this.currentChoice.score === this.maxScore) {
            initialFeedback.innerHTML = `
                <div class="feedback-success">Félicitations, ${level.felicitations} ! <br/>Avec un score de ${this.currentChoice.score}, c'était l'option la plus efficace pour atteindre l'objectif que je t'avais fixé.</div>
            `;
        } else {
            initialFeedback.innerHTML = `
                <div class="feedback-failure">Pas mal mais tu aurais pu obtenir un <b>meilleur score</b> en choisissant l'option :<br/> ${this.bestOption.emoji} ${this.bestOption.text}.</div>
            `;
        }

        document.getElementById('feedback-container').classList.remove('hidden');
        document.getElementById('stage1').classList.remove('hidden');
        document.getElementById('next-consequences').classList.remove('hidden');
        document.getElementById('next-pedagogical').classList.remove('hidden');
        document.getElementById('next-level').classList.add('hidden');
    }

    showConsequences() {
        const level = gameData.levels[this.currentLevel];
        const consequenceText = document.getElementById('consequence-text');

        // Reset and hide all stages except stage1
        document.getElementById('stage2').classList.add('hidden');
        document.getElementById('stage3').classList.add('hidden');
        consequenceText.innerHTML = '';

        if (this.currentChoice.score === this.maxScore) {
            consequenceText.innerHTML = `
                Même si... il y a quelques conséquences catastrophiques avec ce choix :<br/> ${this.currentChoice.consequence}
            `;
        } else {
            consequenceText.innerHTML = `
                C'est l'option qui t'aurait rapporté plus de points... même si elle aurait des conséquences désastreuses !
                <br> ${this.bestOption.consequence}
            `;
        }

        document.getElementById('next-consequences').classList.add('hidden');
        document.getElementById('stage2').classList.remove('hidden');
    }

    showPedagogical() {
        console.log('Showing pedagogical text for level:', this.currentLevel);
        const level = gameData.levels[this.currentLevel];
        console.log('Level data:', level);

        // Reset and hide previous stages
        document.getElementById('stage1').classList.add('hidden');
        document.getElementById('stage2').classList.add('hidden');
        document.getElementById('stage3').classList.add('hidden');

        const pedagogicalText = document.getElementById('pedagogical-text');
        pedagogicalText.innerHTML = level.pedagogicalText;
        console.log('Set pedagogical text to:', level.pedagogicalText);

        document.getElementById('stage3').classList.remove('hidden');
        document.getElementById('next-level').classList.remove('hidden');
        document.getElementById('next-pedagogical').classList.add('hidden');
    }

    nextLevel() {
        this.currentLevel++;
        if (this.currentLevel < gameData.levels.length) {
            this.initializeLevel();
        } else {
            this.showEndScreen();
        }
    }

    typewriterEffect(element, html, speed = 20) {
        // Préparation du contenu
        const container = document.createElement('div');
        container.innerHTML = html;

        // Fonction récursive pour traiter les nœuds
        function processNode(node) {
            const children = Array.from(node.childNodes);
            children.forEach(child => {
                if (child.nodeType === 3 && child.textContent.trim()) { // Nœud texte non vide
                    const span = document.createElement('span');
                    span.setAttribute('data-text', child.textContent);
                    span.textContent = '';
                    child.replaceWith(span);
                } else if (child.nodeType === 1) { // Élément
                    processNode(child);
                }
            });
        }

        // Traiter le contenu
        processNode(container);
        element.innerHTML = container.innerHTML;

        // Récupérer tous les spans à animer
        const spans = element.querySelectorAll('span[data-text]');
        let currentSpan = 0;
        let currentChar = 0;

        function typeNextChar() {
            if (currentSpan >= spans.length) return;

            const span = spans[currentSpan];
            const text = span.getAttribute('data-text');

            if (currentChar < text.length) {
                span.textContent += text[currentChar];
                currentChar++;
                setTimeout(typeNextChar, speed);
            } else {
                currentSpan++;
                currentChar = 0;
                setTimeout(typeNextChar, speed);
            }
        }

        typeNextChar();
    }

    showEndScreen() {
        document.getElementById('level-title').textContent = "Conclusion";
        document.getElementById('level-objective').textContent = "";
        document.getElementById('scene-display').style.display = 'none';
        document.getElementById('options-container').style.display = 'none';
        
        const feedbackContainer = document.getElementById('feedback-container');
        feedbackContainer.classList.remove('hidden');
        document.getElementById('next-level').style.display = 'none';
        
        this.typewriterEffect(feedbackContainer, gameData.endScreenText, 30);
    }
}

// Start the game when the page loads
window.addEventListener('load', () => {
    new Game();
});
