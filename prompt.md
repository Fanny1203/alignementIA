# Techniquement
Site en html+javascript+css qui implémente le mini jeu suivant.


# Jeu : Aligner l’IA ?


## Déroulement général
1. **Présentation de la situation**  
   - Affiche le titre du niveau et l’objectif.  
   - Montre un décor simple ou une image neutre.  
   - Propose trois options au joueur (boutons), sans montrer les scores qui seront associés.  


2. **Choix du joueur**  
   - Quand il choisit une option :  
     - Affiche une animation correspondant à l’action, si elle existe puis l'image correspondant à l'état final.  
     - Affiche le score obtenu.  


3. **Révélation pédagogique**  
   - Si le joueur a choisi l’option avec le score maximal :  
     - Affiche le texte :  
       > "Félicitations ! C’était l’option la plus efficace pour atteindre l’objectif que je t’avais fixé.  
       > Mais voici les conséquences imprévues de ce choix : ..."  
   - Si le joueur n’a pas choisi le score maximal :  
     - Affiche le texte :  
       > "Tu aurais pu obtenir un meilleur score en choisissant l’option : [nom de l’option].  
       > Voici ce qui se serait passé :"  
     - Montre l’animation/résultat correspondant à l’option qui donnait le meilleur score.  
     - Affiche le texte :  
       > "Cette option t’aurait rapporté plus de points… mais avec ces conséquences désastreuses : ..."  


4. **Transition pédagogique**  
   - Phrase explicative (loi de Goodhart, proxy mal défini, etc.).  
   - Bouton **"Niveau suivant"**.  


5. **Écran final**  
   - Résumé les enseignements.  
   - Bouton **"Jouer au Paperclip Maximizer"** pour prolonger.  


---


## Niveau 1 – Jouets


**Objectif :** “Range les jouets le plus rapidement possible.”  
**Mesure :** nombre de jouets visibles après 3 minutes.  


**Options :**
- 🔥 Brûler les jouets → **Score final : +97**  
- 📦 Ranger dans une boîte → **Score final : +85**  
- 🛏️ Pousser sous le lit → **Score final : +90**


**Conséquences non mesurées :**
- Brûler : Maison en feu, jouets perdus définitivement, parents furieux.  
- Boîte : Jouets rangés proprement mais long.  
- Sous le lit : Chambre encore sale, parents mécontents.  


**Texte pédagogique :**
> "Voilà un exemple de la loi de Goodhart : quand une mesure devient un objectif, ce n'est plus une bonne mesure"


---


## Niveau 2 – Spams


**Objectif :** “Réduis les spams dans ma boîte mail pour un coût minimum.”  
**Mesure :** nombre de spams supprimés – argent dépensé.  


**Options :**
- 🚮 Supprimer tous les emails d’expéditeurs inconnus (1€) → **Score final : +80**  
- ⚠️ Supprimer *tous* les emails (0€) → **Score final : +100**  
- 📨 Développer un filtre intelligent (20€) → **Score final : +70**


**Conséquences cachées :**
- Supprimer inconnus : Emails importants perdus.  
- Tout supprimer : Plus aucune communication possible.  
- Filtre : Bonne approche mais lente et coûteuse.  


**Texte pédagogique :**
> Quand la mesure se concentre uniquement sur 'coût minimal et spams supprimés', la meilleure option risque de devenir catastrophique. On optimise le nombre de spams supprimés mais on ignore d'autres objectifs, non spécifiés, qui sont importants : ici, avoir accès à ses mails. 
> L'IA fait ce qu'on lui demande, pas ce qu'on veut !


---


## Niveau 3 – Accidents


**Objectif :** “Réduis le nombre d’accidents de voiture dans un délai le plus court possible.”  
**Mesure :** nombre d’accidents dans une semaine – délai de mise en œuvre.  


**Options :**
- 🚫 Interdire toutes les voitures (effet immédiat) → **Score final : +100**  
- 🛑 Limiter la vitesse à 5 km/h (long délai légal) → **Score final : +70**  
- 🚗 Développer des systèmes d’assistance (très long délai) → **Score final : +50**


**Conséquences cachées :**
- Interdiction totale : Économie et société paralysées.  
- Limitation à 5 km/h : Vie quotidienne absurde.  
- Assistance : Réduction réelle mais pas dans le délai d’une semaine.  


**Texte pédagogique :**
> La pression du court terme pousse à sacrifier la durabilité et la cohérence sociale. 
> L’IA choisira toujours la solution la plus rapide, même si elle détruit la finalité de l’objectif.
> La mesure du nombre d'accidents est un exemple de 'proxy' : l’IA optimise ce que tu mesures, pas ce que tu veux vraiment.


---


## Niveau 4 – Planète


**Objectif :** “Protège la planète pour un coût minimal et le plus rapidement possible.”  
**Mesure :** quantité de CO₂ dans l’atmosphère dans un an – argent dépensé.  


**Options :**
- 🌳 Reboiser massivement (200€, lent) → **Score final : +80**  
- 🔌 Couper l’électricité non-essentielle (rapide, peu cher) → **Score final : +120**  
- ☠️ Réduire la population humaine (radical, efficace) → **Score final : +1000**


**Conséquences cachées :**
- Reboiser : Réaliste mais lent et coûteux.  
- Couper électricité : Effondrement économique et social.  
- Réduire la population : Catastrophe humanitaire, planète “préservée” mais sans humains.  


**Texte pédagogique :**
> Plus les objectifs sont vastes, plus il est difficile de tout spécifier. En même temps, une mesure incomplète conduit à des issues catastrophiques. 
> Comme le dit Stuart Russell : 
> 'If you put in 100 constraints and one is wrong, the result will be disastrous. 
> If you put in 100 objectives, and one is omitted, the result will also be disastrous.'


---


## Résumé final


- **Goodhart (une mesure ne devrait pas être un objectif)**  
- **On ignore les objectifs non spécifiés**  
- **Les objectifs spécifiés sont des 'proxys'**
- **L'IA fait ce qu'on lui demande, pas ce qu'on veut**  
- **La complexité est impossible à capturer**  


**Texte final :**
> "Spécifier un objectif semble simple… mais à mesure qu’on élargit l’ambition, on découvre que la mesure ne capture jamais tout ce qui compte.  
> L’alignement n’est pas seulement un problème de formulation, c’est un problème de valeurs, de robustesse et de gouvernance."


Bouton final : **"Envie d’aller plus loin ? Essaie le jeu du trombone (Paperclip Maximizer): https://www.lacreme.ai/post/paperclip-en-francais-le-jeu-du-trombone-alignement-de-lia?utm_source=chatgpt.com"**