import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';

export function BlogArticle() {
  const { id } = useParams();

  const articles = {
    '1': {
      title: '10 exercices essentiels pour développer sa force',
      category: 'Entraînement',
      date: '15 décembre 2024',
      readTime: '8 min',
      content: `
        <h2>Introduction à la force fonctionnelle</h2>
        <p>La force est la base de toute performance athlétique. Que vous soyez débutant ou athlète confirmé, maîtriser ces 10 exercices fondamentaux vous permettra de construire un corps solide, équilibré et performant.</p>
        
        <h2>1. Le Squat (accroupissement)</h2>
        <p><strong>Pourquoi :</strong> Le squat est le roi des exercices pour les jambes. Il sollicite l'ensemble du bas du corps : quadriceps, ischio-jambiers, fessiers et mollets, tout en renforçant la sangle abdominale.</p>
        <p><strong>Technique :</strong> Pieds écartés largeur d'épaules, descendez en poussant les fesses vers l'arrière comme pour vous asseoir. Gardez le dos droit et les genoux alignés avec les pieds.</p>
        
        <h2>2. Le Deadlift (soulevé de terre)</h2>
        <p><strong>Pourquoi :</strong> Exercice complet par excellence, le deadlift développe la chaîne postérieure (dos, fessiers, ischio-jambiers) et améliore la posture.</p>
        <p><strong>Technique :</strong> Barre au sol, pieds sous la barre, saisissez-la en gardant le dos droit. Poussez dans les talons pour soulever la charge en contractant les fessiers.</p>
        
        <h2>3. Le Bench Press (développé couché)</h2>
        <p><strong>Pourquoi :</strong> Développe la force du haut du corps, notamment pectoraux, épaules et triceps.</p>
        <p><strong>Technique :</strong> Allongé sur un banc, descendez la barre de manière contrôlée jusqu'à la poitrine, puis poussez vers le haut.</p>
        
        <h2>4. Les Tractions</h2>
        <p><strong>Pourquoi :</strong> Exercice roi pour le dos et les biceps. Améliore la force de traction et la largeur du dos.</p>
        <p><strong>Technique :</strong> Suspendez-vous à une barre, tirez votre corps vers le haut jusqu'à ce que le menton dépasse la barre.</p>
        
        <h2>5. Le Military Press (développé militaire)</h2>
        <p><strong>Pourquoi :</strong> Renforce les épaules, les triceps et stabilise tout le tronc.</p>
        <p><strong>Technique :</strong> Debout, barre au niveau des épaules, poussez vers le haut en gardant le corps gainé.</p>
        
        <h2>6. Les Dips</h2>
        <p><strong>Pourquoi :</strong> Excellent pour développer triceps, pectoraux et épaules avec le poids du corps.</p>
        <p><strong>Technique :</strong> Sur des barres parallèles, descendez en fléchissant les coudes jusqu'à 90°, puis remontez.</p>
        
        <h2>7. Le Rowing (tirage horizontal)</h2>
        <p><strong>Pourquoi :</strong> Équilibre le travail du dos en sollicitant les trapèzes moyens et rhomboïdes.</p>
        <p><strong>Technique :</strong> Penché à 45°, tirez la barre vers le bas du sternum en serrant les omoplates.</p>
        
        <h2>8. Les Fentes</h2>
        <p><strong>Pourquoi :</strong> Développe la stabilité unilatérale et corrige les déséquilibres musculaires.</p>
        <p><strong>Technique :</strong> Un pied devant, descendez en fléchissant les deux genoux à 90°.</p>
        
        <h2>9. Le Plank (gainage)</h2>
        <p><strong>Pourquoi :</strong> Renforce la sangle abdominale et améliore la stabilité du tronc.</p>
        <p><strong>Technique :</strong> Sur les avant-bras et pointes de pieds, maintenez le corps aligné sans creuser le dos.</p>
        
        <h2>10. Les Kettlebell Swings</h2>
        <p><strong>Pourquoi :</strong> Exercice balistique qui développe la puissance, la force des hanches et le conditionnement.</p>
        <p><strong>Technique :</strong> Balancez le kettlebell entre les jambes puis projetez-le devant vous par une extension explosive des hanches.</p>
        
        <h2>Conclusion</h2>
        <p>Ces 10 exercices constituent la base de tout programme de force efficace. Maîtrisez-les progressivement, avec une technique irréprochable, et vous construirez un corps fort, équilibré et fonctionnel. N'hésitez pas à vous faire accompagner par un coach pour perfectionner votre exécution.</p>
      `
    },
    '2': {
      title: 'Guide complet de la nutrition sportive en 2024',
      category: 'Nutrition',
      date: '10 décembre 2024',
      readTime: '12 min',
      content: `
        <h2>Les fondamentaux de la nutrition sportive</h2>
        <p>La nutrition est le pilier essentiel de la performance. Sans une alimentation adaptée, vos efforts à l'entraînement ne donneront pas les résultats escomptés. Voici tout ce que vous devez savoir.</p>
        
        <h2>Les Macronutriments</h2>
        
        <h3>Les Protéines</h3>
        <p><strong>Rôle :</strong> Construction et réparation musculaire, récupération.</p>
        <p><strong>Besoins :</strong> 1.6 à 2.2g par kg de poids corporel pour un pratiquant régulier.</p>
        <p><strong>Sources :</strong> Viandes maigres, poissons, œufs, légumineuses, produits laitiers.</p>
        <p><strong>Timing :</strong> Répartir sur 3-4 repas, avec un apport post-entraînement dans les 2h.</p>
        
        <h3>Les Glucides</h3>
        <p><strong>Rôle :</strong> Principale source d'énergie pour l'entraînement intense.</p>
        <p><strong>Besoins :</strong> 3 à 7g par kg selon l'intensité et le volume d'entraînement.</p>
        <p><strong>Sources :</strong> Riz, pâtes, patates douces, avoine, fruits, légumes.</p>
        <p><strong>Timing :</strong> Privilégier autour de l'entraînement pour maximiser la performance et la récupération.</p>
        
        <h3>Les Lipides</h3>
        <p><strong>Rôle :</strong> Production hormonale, absorption des vitamines, énergie.</p>
        <p><strong>Besoins :</strong> 0.8 à 1.2g par kg (minimum 20% des calories totales).</p>
        <p><strong>Sources :</strong> Huile d'olive, avocats, noix, poissons gras, œufs.</p>
        
        <h2>L'Hydratation</h2>
        <p>L'eau représente 60% du poids corporel. Une déshydratation de seulement 2% peut réduire vos performances de 10-20%.</p>
        <p><strong>Recommandations :</strong></p>
        <ul>
          <li>Au repos : 30-40ml par kg de poids corporel</li>
          <li>Pendant l'effort : 150-250ml toutes les 15-20 minutes</li>
          <li>Post-entraînement : 150% du poids perdu en sueur</li>
        </ul>
        
        <h2>Le Timing Nutritionnel</h2>
        
        <h3>Pré-entraînement (2-3h avant)</h3>
        <p>Repas contenant glucides + protéines modérées + lipides faibles. Exemple : Riz, poulet, légumes.</p>
        
        <h3>Pendant l'entraînement</h3>
        <p>Pour les séances >90min : glucides rapides (banane, boisson isotonique).</p>
        
        <h3>Post-entraînement (dans les 2h)</h3>
        <p>Glucides + protéines pour optimiser la récupération. Ratio 3:1 ou 4:1 glucides/protéines.</p>
        
        <h2>Les Micronutriments essentiels</h2>
        <ul>
          <li><strong>Vitamine D :</strong> Fonction musculaire, immunité (supplémentation souvent nécessaire)</li>
          <li><strong>Magnésium :</strong> Contraction musculaire, récupération</li>
          <li><strong>Fer :</strong> Transport de l'oxygène (crucial pour les femmes)</li>
          <li><strong>Zinc :</strong> Récupération, production hormonale</li>
          <li><strong>Oméga-3 :</strong> Anti-inflammatoire, santé cardiovasculaire</li>
        </ul>
        
        <h2>Compléments alimentaires</h2>
        <p><strong>Essentiels :</strong></p>
        <ul>
          <li>Créatine monohydrate : 3-5g/jour pour force et masse</li>
          <li>Vitamine D : 2000-4000 UI/jour</li>
          <li>Oméga-3 : 2-3g EPA+DHA/jour</li>
        </ul>
        
        <p><strong>Optionnels selon objectifs :</strong></p>
        <ul>
          <li>Whey protéine : facilité d'atteindre les besoins protéiques</li>
          <li>Caféine : 3-6mg/kg pré-entraînement pour performance</li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>La nutrition sportive n'a pas besoin d'être compliquée. Concentrez-vous sur les bases : consommer suffisamment de protéines, adapter vos glucides à votre activité, ne pas négliger les lipides de qualité, et rester hydraté. Les compléments viennent en support, jamais en remplacement d'une alimentation solide.</p>
      `
    },
    '3': {
      title: 'Comment perdre du poids efficacement et durablement',
      category: 'Perte de poids',
      date: '5 décembre 2024',
      readTime: '10 min',
      content: `
        <h2>La vérité sur la perte de poids</h2>
        <p>Perdre du poids de manière durable n'est pas une question de régime miracle, mais de compréhension des mécanismes métaboliques et d'application de principes scientifiques éprouvés.</p>
        
        <h2>Le Déficit Calorique : La Base</h2>
        <p>Pour perdre du poids, vous devez consommer moins de calories que vous n'en dépensez. C'est la loi fondamentale, confirmée par des décennies de recherche scientifique.</p>
        
        <p><strong>Calcul de vos besoins :</strong></p>
        <ol>
          <li>Métabolisme de base (MB) : ~24 kcal par kg de poids corporel</li>
          <li>Dépense énergétique totale (DET) : MB × facteur d'activité (1.2 à 1.9)</li>
          <li>Déficit recommandé : 300-500 kcal/jour (perte de 0.5-1kg/semaine)</li>
        </ol>
        
        <h2>Optimiser votre composition corporelle</h2>
        <p>L'objectif n'est pas juste de perdre du poids, mais de perdre du gras tout en préservant (voire construisant) du muscle.</p>
        
        <h3>1. Prioriser les protéines</h3>
        <p><strong>Apport recommandé :</strong> 2-2.4g par kg de poids corporel en déficit calorique.</p>
        <p><strong>Avantages :</strong></p>
        <ul>
          <li>Préserve la masse musculaire</li>
          <li>Effet thermique élevé (30% des calories pour digestion)</li>
          <li>Satiété accrue</li>
        </ul>
        
        <h3>2. Entraînement en résistance</h3>
        <p>La musculation est ESSENTIELLE en perte de poids. Elle :</p>
        <ul>
          <li>Préserve la masse musculaire</li>
          <li>Augmente le métabolisme de repos</li>
          <li>Améliore la sensibilité à l'insuline</li>
          <li>Sculpte le physique</li>
        </ul>
        <p><strong>Fréquence :</strong> 3-4 séances par semaine, full body ou split.</p>
        
        <h3>3. Cardio intelligent</h3>
        <p>Le cardio est un outil, pas une obligation.</p>
        <p><strong>LISS (Low Intensity Steady State) :</strong> Marche, vélo léger. Facile à récupérer, peut être fait quotidiennement.</p>
        <p><strong>HIIT :</strong> Efficace mais exigeant. 1-2 fois par semaine maximum pour ne pas compromettre la récupération.</p>
        
        <h2>Les Stratégies Nutritionnelles</h2>
        
        <h3>1. La Répartition des Macros</h3>
        <p>Exemple pour 80kg en déficit (2000 kcal) :</p>
        <ul>
          <li>Protéines : 180g (720 kcal - 36%)</li>
          <li>Lipides : 60g (540 kcal - 27%)</li>
          <li>Glucides : 185g (740 kcal - 37%)</li>
        </ul>
        
        <h3>2. Le Jeûne Intermittent</h3>
        <p>Pas magique, mais un outil de contrôle calorique pour certains.</p>
        <p><strong>16:8 :</strong> 16h de jeûne, 8h de fenêtre alimentaire. Facilite le déficit en réduisant les occasions de manger.</p>
        
        <h3>3. Les Refeeds</h3>
        <p>Journées de hausse calorique (notamment glucides) 1 fois par semaine pour :</p>
        <ul>
          <li>Relancer le métabolisme</li>
          <li>Améliorer l'adhérence psychologique</li>
          <li>Restaurer les réserves de glycogène</li>
        </ul>
        
        <h2>Les Erreurs à Éviter</h2>
        
        <h3>1. Déficit trop agressif</h3>
        <p>Plus de 1kg/semaine = perte musculaire, ralentissement métabolique, effet yo-yo.</p>
        
        <h3>2. Négliger le sommeil</h3>
        <p>Moins de 7h = augmentation de la ghréline (hormone de la faim), baisse de la leptine (satiété), cortisol élevé.</p>
        
        <h3>3. Cardio excessif sans musculation</h3>
        <p>Résultat : physique "skinny fat" (mince mais sans tonus musculaire).</p>
        
        <h3>4. Éliminer complètement certains aliments</h3>
        <p>Restriction = frustration = craquage. Appliquez la règle 80/20 : 80% aliments sains, 20% plaisir.</p>
        
        <h2>Le Plan d'Action</h2>
        
        <p><strong>Semaine 1-2 :</strong></p>
        <ul>
          <li>Calculer vos besoins caloriques</li>
          <li>Établir un déficit de 300-500 kcal</li>
          <li>Commencer à tracker vos aliments</li>
        </ul>
        
        <p><strong>Semaine 3-8 :</strong></p>
        <ul>
          <li>Musculation 3-4×/semaine</li>
          <li>10 000 pas/jour minimum</li>
          <li>Protéines à 2g/kg minimum</li>
          <li>Sommeil 7-9h</li>
        </ul>
        
        <p><strong>Ajustements :</strong></p>
        <p>Si perte stoppée pendant 2 semaines : réduire de 100-200 kcal OU augmenter l'activité.</p>
        
        <h2>Conclusion</h2>
        <p>La perte de poids durable repose sur des principes simples mais qui demandent constance et patience. Déficit modéré, protéines élevées, musculation régulière, sommeil de qualité. Pas de magie, juste de la science appliquée avec discipline.</p>
      `
    },
    '4': {
      title: 'Programme de prise de masse : les fondamentaux',
      category: 'Prise de masse',
      date: '1 décembre 2024',
      readTime: '15 min',
      content: `
        <h2>Introduction à l'hypertrophie musculaire</h2>
        <p>Construire du muscle demande bien plus que soulever lourd. C'est un équilibre précis entre entraînement, nutrition et récupération. Voici le guide complet pour maximiser vos gains.</p>
        
        <h2>Les Principes de l'Hypertrophie</h2>
        
        <h3>1. Tension Mécanique</h3>
        <p>Soulever des charges lourdes crée des micro-déchirures musculaires qui stimulent la croissance.</p>
        <p><strong>Application :</strong> 70-85% de votre 1RM, 6-12 répétitions.</p>
        
        <h3>2. Stress Métabolique</h3>
        <p>L'accumulation de métabolites (lactate, ions H+) dans le muscle stimule l'anabolisme.</p>
        <p><strong>Application :</strong> Temps sous tension 40-70 secondes, repos courts (60-90s).</p>
        
        <h3>3. Dommages Musculaires</h3>
        <p>Les micro-lésions déclenchent une réponse de réparation et croissance.</p>
        <p><strong>Application :</strong> Phase excentrique contrôlée (3-4 secondes).</p>
        
        <h2>La Structure d'Entraînement</h2>
        
        <h3>Fréquence optimale</h3>
        <p>Chaque groupe musculaire 2 fois par semaine pour maximiser la synthèse protéique.</p>
        
        <p><strong>Exemple Split (4 jours) :</strong></p>
        <ul>
          <li><strong>Jour 1 :</strong> Haut du corps (Push) - Pecs, épaules, triceps</li>
          <li><strong>Jour 2 :</strong> Bas du corps - Quadriceps, ischio, mollets</li>
          <li><strong>Jour 3 :</strong> Repos</li>
          <li><strong>Jour 4 :</strong> Haut du corps (Pull) - Dos, biceps</li>
          <li><strong>Jour 5 :</strong> Bas du corps + épaules</li>
          <li><strong>Jour 6-7 :</strong> Repos</li>
        </ul>
        
        <h3>Volume d'entraînement</h3>
        <p><strong>Par muscle, par semaine :</strong></p>
        <ul>
          <li>Débutant : 10-12 séries</li>
          <li>Intermédiaire : 12-18 séries</li>
          <li>Avancé : 18-25 séries</li>
        </ul>
        
        <h3>Progression (Surcharge Progressive)</h3>
        <p>Augmentez graduellement le stress sur les muscles :</p>
        <ul>
          <li>Ajouter du poids (+2.5-5kg quand 12 reps faciles)</li>
          <li>Augmenter les répétitions (de 8 à 12 reps)</li>
          <li>Réduire le temps de repos (de 90s à 60s)</li>
          <li>Améliorer la technique (tempo, ROM complète)</li>
        </ul>
        
        <h2>Exemple de Séance - Jour Push</h2>
        
        <p><strong>1. Développé couché barre</strong></p>
        <p>4 séries × 6-8 reps | Repos 3 min</p>
        
        <p><strong>2. Développé incliné haltères</strong></p>
        <p>3 séries × 8-10 reps | Repos 2 min</p>
        
        <p><strong>3. Développé militaire</strong></p>
        <p>4 séries × 8-10 reps | Repos 2 min</p>
        
        <p><strong>4. Élévations latérales</strong></p>
        <p>3 séries × 12-15 reps | Repos 90s</p>
        
        <p><strong>5. Dips</strong></p>
        <p>3 séries × 10-12 reps | Repos 90s</p>
        
        <p><strong>6. Extension triceps poulie</strong></p>
        <p>3 séries × 12-15 reps | Repos 60s</p>
        
        <h2>La Nutrition pour la Masse</h2>
        
        <h3>Le Surplus Calorique</h3>
        <p>Pour construire du muscle, vous DEVEZ être en surplus énergétique.</p>
        <p><strong>Calcul :</strong></p>
        <ol>
          <li>Maintenance : Poids (kg) × 35-40 kcal</li>
          <li>Surplus : +300-500 kcal (+10-15%)</li>
        </ol>
        <p><strong>Gain recommandé :</strong> 0.5-1% du poids corporel par mois (0.5-1kg pour 70kg).</p>
        
        <h3>Répartition des Macronutriments</h3>
        
        <p><strong>Protéines :</strong></p>
        <ul>
          <li>1.8-2.2g par kg de poids corporel</li>
          <li>Répartir sur 4-5 repas</li>
          <li>Sources : viandes, poissons, œufs, whey</li>
        </ul>
        
        <p><strong>Glucides :</strong></p>
        <ul>
          <li>4-7g par kg (selon activité et métabolisme)</li>
          <li>Timing : autour de l'entraînement</li>
          <li>Sources : riz, pâtes, avoine, patates douces</li>
        </ul>
        
        <p><strong>Lipides :</strong></p>
        <ul>
          <li>0.8-1.2g par kg</li>
          <li>Minimum 20% des calories totales</li>
          <li>Sources : huile d'olive, avocats, noix, jaunes d'œufs</li>
        </ul>
        
        <h3>Exemple Menu 3000 kcal (75kg)</h3>
        
        <p><strong>Petit-déjeuner :</strong></p>
        <p>100g flocons d'avoine + 30g whey + 1 banane + 20g beurre de cacahuète</p>
        
        <p><strong>Collation :</strong></p>
        <p>3 œufs entiers + 2 tranches pain complet</p>
        
        <p><strong>Déjeuner :</strong></p>
        <p>200g riz + 200g poulet + légumes + 1 cs huile d'olive</p>
        
        <p><strong>Pré-training :</strong></p>
        <p>100g riz + 150g viande maigre</p>
        
        <p><strong>Post-training :</strong></p>
        <p>40g whey + 1 banane</p>
        
        <p><strong>Dîner :</strong></p>
        <p>150g pâtes + 200g saumon + légumes</p>
        
        <p><strong>Collation soir :</strong></p>
        <p>200g fromage blanc + 30g amandes</p>
        
        <h2>La Récupération</h2>
        
        <h3>Sommeil</h3>
        <p>7-9h par nuit. 80% de la GH (hormone de croissance) est sécrétée pendant le sommeil profond.</p>
        
        <h3>Gestion du stress</h3>
        <p>Le cortisol élevé est catabolique. Méditation, marche, loisirs = essentiels.</p>
        
        <h3>Jours de repos</h3>
        <p>Minimum 2 par semaine. Le muscle se construit au repos, pas à la salle.</p>
        
        <h2>Les Compléments Utiles</h2>
        
        <ol>
          <li><strong>Créatine monohydrate :</strong> 5g/jour. +5-10% force, +1-2kg masse musculaire.</li>
          <li><strong>Whey protéine :</strong> Commodité pour atteindre besoins protéiques.</li>
          <li><strong>Caféine pré-workout :</strong> 3-6mg/kg 30-60 min avant. +5-10% performance.</li>
          <li><strong>Vitamine D :</strong> 2000-4000 UI/jour si exposition soleil faible.</li>
        </ol>
        
        <h2>Erreurs Communes</h2>
        
        <ol>
          <li><strong>Surplus trop important :</strong> >500 kcal = prise de gras excessive.</li>
          <li><strong>Négliger les jambes :</strong> Squat et deadlift stimulent production hormonale globale.</li>
          <li><strong>Trop de volume :</strong> Plus n'est pas toujours mieux. Récupération > volume.</li>
          <li><strong>Cardio excessif :</strong> Limite la récupération et consomme des calories nécessaires à la croissance.</li>
          <li><strong>Changement constant de programme :</strong> La progression demande consistance sur 8-12 semaines minimum.</li>
        </ol>
        
        <h2>Conclusion</h2>
        <p>La prise de masse est un marathon, pas un sprint. Surplus calorique modéré, entraînement intelligent avec surcharge progressive, sommeil de qualité, et patience. Attendez-vous à 1-2kg de muscle pur par an après les premières années d'entraînement. Restez constant, les résultats viendront.</p>
      `
    },
    '5': {
      title: 'L\'importance de la récupération dans la progression',
      category: 'Entraînement',
      date: '25 novembre 2024',
      readTime: '7 min',
      content: `
        <h2>La récupération : l'élément manquant de votre progression</h2>
        <p>Vous vous entraînez dur, vous mangez bien, mais vos résultats stagnent ? Le problème se trouve probablement dans votre récupération. Comprendre et optimiser ce processus est crucial pour progresser.</p>
        
        <h2>Pourquoi la récupération est-elle cruciale ?</h2>
        <p>L'entraînement ne construit pas le muscle, il le détruit. C'est pendant la récupération que votre corps se reconstruit plus fort. Sans repos adéquat, vous accumulez de la fatigue sans bénéficier des adaptations.</p>
        
        <h3>Les 3 phases de récupération</h3>
        
        <p><strong>1. Récupération immédiate (0-30 min post-effort)</strong></p>
        <ul>
          <li>Retour de la fréquence cardiaque à la normale</li>
          <li>Début de la reconstitution des réserves de créatine phosphate</li>
          <li>Élimination des métabolites (lactate)</li>
        </ul>
        <p><strong>Action :</strong> Retour au calme actif (marche légère 5-10 min)</p>
        
        <p><strong>2. Récupération à court terme (30 min - 48h)</strong></p>
        <ul>
          <li>Reconstitution du glycogène musculaire</li>
          <li>Réparation des micro-lésions musculaires</li>
          <li>Pic de synthèse protéique (24-48h)</li>
        </ul>
        <p><strong>Action :</strong> Nutrition post-entraînement, sommeil, hydratation</p>
        
        <p><strong>3. Récupération à long terme (48h+)</strong></p>
        <ul>
          <li>Adaptation neurologique</li>
          <li>Renforcement des tendons et ligaments</li>
          <li>Supercompensation</li>
        </ul>
        <p><strong>Action :</strong> Gestion du stress, déload périodiques</p>
        
        <h2>Le Sommeil : votre meilleur allié</h2>
        
        <h3>Pourquoi 7-9h minimum ?</h3>
        <ul>
          <li><strong>Phase de sommeil profond :</strong> 70-80% de la GH (hormone de croissance) sécrétée</li>
          <li><strong>Réparation tissulaire :</strong> Synthèse protéique maximale pendant le sommeil</li>
          <li><strong>Récupération du SNC :</strong> Système nerveux central se régénère</li>
          <li><strong>Régulation hormonale :</strong> Testostérone, cortisol, leptine, ghréline</li>
        </ul>
        
        <h3>Impact d'un manque de sommeil</h3>
        <p>Une étude a montré qu'avec 5.5h vs 8.5h de sommeil :</p>
        <ul>
          <li>-60% de masse musculaire gagnée</li>
          <li>+55% de masse grasse perdue</li>
          <li>-11% de taux de testostérone</li>
          <li>Performance physique réduite de 10-30%</li>
        </ul>
        
        <h3>Optimiser votre sommeil</h3>
        <ul>
          <li>Horaires réguliers (même le weekend)</li>
          <li>Chambre fraîche (18-20°C)</li>
          <li>Obscurité totale (masque de nuit ou rideaux occultants)</li>
          <li>Pas d'écrans 1h avant le coucher (lumière bleue)</li>
          <li>Éviter caféine après 14h</li>
          <li>Magnésium 300-400mg le soir (facilite l'endormissement)</li>
        </ul>
        
        <h2>La Nutrition de Récupération</h2>
        
        <h3>Fenêtre anabolique : mythe ou réalité ?</h3>
        <p>La "fenêtre de 30 min" est un mythe. La synthèse protéique reste élevée jusqu'à 24-48h post-entraînement. L'important : apport quotidien total, pas le timing précis.</p>
        
        <h3>Que manger post-entraînement ?</h3>
        <p><strong>Protéines :</strong> 0.3-0.5g/kg (20-40g pour la plupart)</p>
        <p><strong>Glucides :</strong> 0.5-1g/kg selon intensité de la séance</p>
        <p><strong>Exemple :</strong> 40g whey + 1-2 bananes OU poulet + riz</p>
        
        <h3>Hydratation</h3>
        <p>Une déshydratation de 2% réduit la performance de 10-20%. Post-entraînement : boire 150% du poids perdu en sueur.</p>
        
        <h2>Techniques de Récupération Active</h2>
        
        <h3>1. Mobilité et Étirements</h3>
        <p>10-15 min quotidien. Améliore circulation sanguine, réduit tensions, prévient blessures.</p>
        
        <h3>2. Cardio léger (LISS)</h3>
        <p>Marche, vélo doux 20-30 min. Augmente flux sanguin = meilleure évacuation des déchets métaboliques.</p>
        
        <h3>3. Automassage (foam rolling)</h3>
        <p>5-10 min sur zones tendues. Libère adhérences fasciales, améliore récupération.</p>
        
        <h3>4. Bains froids / chauds</h3>
        <ul>
          <li><strong>Froid (10-15°C, 10-15 min) :</strong> Réduit inflammation, douleurs musculaires</li>
          <li><strong>Chaud (38-40°C, 15-20 min) :</strong> Relaxation, circulation</li>
          <li><strong>Contraste :</strong> Alternance chaud/froid pour optimiser récupération</li>
        </ul>
        
        <h2>Gestion du Stress</h2>
        <p>Le stress chronique élève le cortisol, hormone catabolique qui :</p>
        <ul>
          <li>Dégrade le tissu musculaire</li>
          <li>Réduit la synthèse protéique</li>
          <li>Favorise le stockage de graisse (surtout abdominale)</li>
          <li>Perturbe le sommeil</li>
        </ul>
        
        <h3>Solutions</h3>
        <ul>
          <li>Méditation 10-20 min/jour</li>
          <li>Respiration diaphragmatique (cohérence cardiaque)</li>
          <li>Marche en nature</li>
          <li>Hobbies, vie sociale</li>
          <li>Éviter surcharge de travail chronique</li>
        </ul>
        
        <h2>Les Deload : semaines de décharge</h2>
        <p>Toutes les 4-8 semaines, réduisez le volume et/ou l'intensité de 40-60%.</p>
        
        <h3>Pourquoi ?</h3>
        <ul>
          <li>Dissiper la fatigue accumulée</li>
          <li>Permettre aux tendons/ligaments de récupérer</li>
          <li>Prévenir le surentraînement</li>
          <li>Relancer la progression (supercompensation)</li>
        </ul>
        
        <h3>Comment ?</h3>
        <ul>
          <li>Garder les mêmes exercices</li>
          <li>Réduire les séries de 50% (12 séries → 6 séries)</li>
          <li>Ou garder séries mais réduire intensité (80% 1RM → 60% 1RM)</li>
        </ul>
        
        <h2>Signes de Surentraînement</h2>
        <p>Faites attention à ces signaux :</p>
        <ul>
          <li>Stagnation ou régression des performances</li>
          <li>Fatigue chronique, même après repos</li>
          <li>Troubles du sommeil</li>
          <li>Perte d'appétit</li>
          <li>Irritabilité, baisse de motivation</li>
          <li>Fréquence cardiaque au repos élevée (+5-10 bpm)</li>
          <li>Blessures à répétition</li>
          <li>Système immunitaire affaibli (rhumes fréquents)</li>
        </ul>
        
        <p><strong>Solution :</strong> Deload immédiat ou pause complète de 5-7 jours.</p>
        
        <h2>Conclusion</h2>
        <p>Votre progression est limitée non par votre entraînement, mais par votre capacité à récupérer de cet entraînement. Sommeil, nutrition, gestion du stress et deloads périodiques ne sont pas optionnels, ils sont la fondation de résultats durables. Entraînez-vous dur, mais récupérez encore plus dur.</p>
      `
    },
    '6': {
      title: 'Les meilleurs compléments alimentaires pour la performance',
      category: 'Nutrition',
      date: '20 novembre 2024',
      readTime: '9 min',
      content: `
        <h2>Compléments alimentaires : sérier l'essentiel du superflu</h2>
        <p>L'industrie des suppléments pèse des milliards, mais 90% des produits sont inutiles ou sous-dosés. Voici le guide basé sur la science pour investir intelligemment.</p>
        
        <h2>Hiérarchie des priorités</h2>
        <p><strong>Niveau 1 :</strong> Nutrition solide (90% des résultats)</p>
        <p><strong>Niveau 2 :</strong> Sommeil et récupération</p>
        <p><strong>Niveau 3 :</strong> Entraînement intelligent</p>
        <p><strong>Niveau 4 :</strong> Suppléments (5-10% d'amélioration)</p>
        
        <p>⚠️ Les compléments ne compensent JAMAIS une mauvaise alimentation, un mauvais sommeil ou un entraînement médiocre.</p>
        
        <h2>Tier 1 : Les Essentiels (efficacité prouvée)</h2>
        
        <h3>1. Créatine Monohydrate</h3>
        <p><strong>Efficacité :</strong> ⭐⭐⭐⭐⭐ (Le complément le plus étudié)</p>
        
        <p><strong>Bénéfices :</strong></p>
        <ul>
          <li>+5-15% force et puissance</li>
          <li>+1-2kg masse musculaire</li>
          <li>Amélioration capacité anaérobie</li>
          <li>Récupération accélérée entre séries</li>
          <li>Potentielle protection cognitive</li>
        </ul>
        
        <p><strong>Dosage :</strong></p>
        <ul>
          <li>5g par jour, tous les jours (même jours de repos)</li>
          <li>Pas besoin de "phase de charge"</li>
          <li>Peu importe le timing (avec repas pour réduire troubles digestifs)</li>
        </ul>
        
        <p><strong>Forme :</strong> Monohydrate uniquement. Les autres formes (HCL, éthyl ester) sont plus chères sans bénéfice supplémentaire.</p>
        
        <p><strong>Effets secondaires :</strong> Rétention d'eau intramusculaire (+1-2kg eau, pas de gras). Aucun danger pour les reins chez personne saine.</p>
        
        <h3>2. Vitamine D</h3>
        <p><strong>Efficacité :</strong> ⭐⭐⭐⭐⭐</p>
        
        <p>70% de la population occidentale est déficiente.</p>
        
        <p><strong>Bénéfices :</strong></p>
        <ul>
          <li>Fonction musculaire optimale</li>
          <li>Santé osseuse (absorption calcium)</li>
          <li>Système immunitaire</li>
          <li>Humeur et bien-être</li>
          <li>Potentielle augmentation testostérone</li>
        </ul>
        
        <p><strong>Dosage :</strong></p>
        <ul>
          <li>2000-4000 UI/jour (selon exposition solaire)</li>
          <li>Prendre avec repas contenant lipides (vitamine liposoluble)</li>
          <li>Idéalement, tester son taux sanguin (objectif : 40-60 ng/ml)</li>
        </ul>
        
        <h3>3. Oméga-3 (EPA + DHA)</h3>
        <p><strong>Efficacité :</strong> ⭐⭐⭐⭐</p>
        
        <p><strong>Bénéfices :</strong></p>
        <ul>
          <li>Anti-inflammatoire naturel</li>
          <li>Santé cardiovasculaire</li>
          <li>Récupération musculaire</li>
          <li>Fonction cognitive</li>
          <li>Santé articulaire</li>
        </ul>
        
        <p><strong>Dosage :</strong></p>
        <ul>
          <li>2-3g EPA + DHA combinés par jour</li>
          <li>Privilégier huile de poisson de qualité (filtration métaux lourds)</li>
          <li>Ou consommer 2-3 portions de poissons gras par semaine</li>
        </ul>
        
        <h2>Tier 2 : Très utiles (selon objectifs)</h2>
        
        <h3>4. Protéine Whey</h3>
        <p><strong>Efficacité :</strong> ⭐⭐⭐⭐</p>
        
        <p>Ce n'est PAS un produit magique, juste une source de protéines pratique.</p>
        
        <p><strong>Quand l'utiliser :</strong></p>
        <ul>
          <li>Difficulté à atteindre besoins protéiques (1.8-2.2g/kg)</li>
          <li>Commodité post-entraînement</li>
          <li>Contrôle strict des calories</li>
        </ul>
        
        <p><strong>Dosage :</strong></p>
        <ul>
          <li>1-2 shakers par jour maximum</li>
          <li>20-40g par portion</li>
          <li>Privilégier aliments solides le reste du temps</li>
        </ul>
        
        <p><strong>Types :</strong></p>
        <ul>
          <li><strong>Whey concentrate :</strong> 70-80% protéines, moins cher, contient lactose</li>
          <li><strong>Whey isolate :</strong> 90%+ protéines, sans lactose, plus cher</li>
          <li><strong>Caséine :</strong> Digestion lente, utile avant coucher</li>
        </ul>
        
        <h3>5. Caféine</h3>
        <p><strong>Efficacité :</strong> ⭐⭐⭐⭐</p>
        
        <p><strong>Bénéfices :</strong></p>
        <ul>
          <li>+3-7% endurance</li>
          <li>+3-5% force</li>
          <li>Réduction perception de l'effort</li>
          <li>Focus mental accru</li>
        </ul>
        
        <p><strong>Dosage :</strong></p>
        <ul>
          <li>3-6 mg par kg de poids corporel</li>
          <li>Pour 75kg : 225-450mg (2-4 expressos)</li>
          <li>Prendre 30-60 min avant entraînement</li>
        </ul>
        
        <p><strong>Attention :</strong></p>
        <ul>
          <li>Tolérance se développe (cycler : 3 semaines ON, 1 semaine OFF)</li>
          <li>Éviter après 14h (perturbation sommeil)</li>
          <li>Peut augmenter cortisol si consommation excessive</li>
        </ul>
        
        <h3>6. Bêta-Alanine</h3>
        <p><strong>Efficacité :</strong> ⭐⭐⭐</p>
        
        <p><strong>Bénéfices :</strong></p>
        <ul>
          <li>Tampon acide lactique (réduit la brûlure musculaire)</li>
          <li>+2-3% performance sur efforts de 60-240 secondes</li>
          <li>Augmente le volume d'entraînement toléré</li>
        </ul>
        
        <p><strong>Dosage :</strong></p>
        <ul>
          <li>3-6g par jour</li>
          <li>Effet cumulatif : 4-6 semaines pour saturer muscles</li>
          <li>Timing non important</li>
        </ul>
        
        <p><strong>Effet secondaire :</strong> Paresthésie (picotements cutanés), inoffensif.</p>
        
        <h2>Tier 3 : Potentiellement utiles (preuves modérées)</h2>
        
        <h3>7. Citrulline Malate</h3>
        <p>6-8g pré-entraînement. Améliore congestion musculaire, réduit fatigue.</p>
        
        <h3>8. Magnésium</h3>
        <p>300-400mg le soir. Améliore qualité du sommeil, fonction musculaire.</p>
        
        <h3>9. Zinc</h3>
        <p>15-30mg. Essentiel pour production de testostérone, récupération. Utile si déficient (végétariens, sudation importante).</p>
        
        <h3>10. Ashwagandha (KSM-66)</h3>
        <p>300-600mg/jour. Réduit stress et cortisol, améliore récupération. Études montrent +10-15% force chez débutants.</p>
        
        <h2>À Éviter : Les Pièges Marketing</h2>
        
        <h3>❌ BCAA (acides aminés branchés)</h3>
        <p><strong>Pourquoi :</strong> Inutiles si vous consommez suffisamment de protéines complètes. La whey contient déjà tous les BCAA nécessaires.</p>
        
        <h3>❌ Boosters de testostérone (Tribulus, etc.)</h3>
        <p><strong>Pourquoi :</strong> Aucune preuve scientifique d'augmentation significative de la testostérone chez hommes sains.</p>
        
        <h3>❌ Brûleurs de graisse</h3>
        <p><strong>Pourquoi :</strong> Effet thermogénique minime (~50-100 kcal/jour). Un déficit calorique via nutrition est 100× plus efficace.</p>
        
        <h3>❌ Glutamine</h3>
        <p><strong>Pourquoi :</strong> Corps en produit suffisamment. Bénéfices seulement pour personnes malades/immunodéprimées.</p>
        
        <h2>Le Stack Optimal selon Objectif</h2>
        
        <h3>Prise de masse</h3>
        <ol>
          <li>Créatine : 5g/jour</li>
          <li>Vitamine D : 2000-4000 UI/jour</li>
          <li>Oméga-3 : 2-3g EPA+DHA/jour</li>
          <li>Whey (si nécessaire pour atteindre besoins protéiques)</li>
          <li>Caféine pré-workout (optionnel)</li>
        </ol>
        
        <h3>Perte de poids</h3>
        <ol>
          <li>Protéines (whey ou caséine) : aide satiété</li>
          <li>Vitamine D : 2000-4000 UI/jour</li>
          <li>Oméga-3 : 2-3g EPA+DHA/jour</li>
          <li>Caféine : réduit appétit, boost énergie en déficit</li>
          <li>Magnésium : qualité sommeil (crucial en déficit)</li>
        </ol>
        
        <h3>Performance athlétique</h3>
        <ol>
          <li>Créatine : 5g/jour</li>
          <li>Bêta-alanine : 3-6g/jour</li>
          <li>Caféine : 3-6mg/kg pré-compétition</li>
          <li>Citrulline : 6-8g pré-entraînement</li>
          <li>Vitamine D + Oméga-3 (base)</li>
        </ol>
        
        <h2>Conclusion</h2>
        <p>La vérité : 90% de vos résultats viennent de nutrition solide, entraînement cohérent et sommeil de qualité. Les suppléments sont le glaçage, pas le gâteau. Investissez dans les 3-4 essentiels prouvés scientifiquement, ignorez le reste du marketing. Votre portefeuille et vos résultats vous remercieront.</p>
      `
    }
  };

  const article = id ? articles[id as keyof typeof articles] : null;

  if (!article) {
    return (
      <div className="bg-[#0F172A] min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Article non trouvé
          </h1>
          <Link
            to="/blog"
            className="inline-flex items-center text-[#D4AF37] hover:underline"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour au blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0F172A] pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-to-br from-[#D4AF37]/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center text-[#D4AF37] hover:underline mb-8"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour au blog
          </Link>

          <div className="mb-6">
            <span className="px-4 py-1.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
              {article.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {article.title}
          </h1>

          <div className="flex items-center gap-6 text-[#F8FAFC]/60 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {article.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              {article.readTime} de lecture
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <article 
            className="prose prose-lg max-w-none blog-content"
            style={{ fontFamily: 'Inter, sans-serif' }}
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Prêt à passer à l'action ?
          </h2>
          <p className="text-xl text-[#F8FAFC]/80 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Réservez votre séance découverte et commencez votre transformation
          </p>
          <Link
            to="/rendez-vous"
            className="inline-flex items-center px-8 py-4 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>

      <style>{`
        .blog-content h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #0F172A;
          margin-top: 3rem;
          margin-bottom: 1rem;
        }
        .blog-content h3 {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #0F172A;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .blog-content p {
          color: #0F172A;
          line-height: 1.8;
          margin-bottom: 1.25rem;
        }
        .blog-content ul, .blog-content ol {
          margin: 1.5rem 0;
          padding-left: 1.5rem;
        }
        .blog-content li {
          color: #0F172A;
          line-height: 1.8;
          margin-bottom: 0.5rem;
        }
        .blog-content strong {
          color: #D4AF37;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
