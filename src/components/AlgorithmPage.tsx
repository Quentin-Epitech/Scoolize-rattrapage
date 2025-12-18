import { motion } from 'framer-motion'
import './AlgorithmPage.css'

interface AlgorithmPageProps {
  onBack?: () => void}

export default function AlgorithmPage({ onBack }: AlgorithmPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="algorithm-page">
      {onBack && (
        <button onClick={onBack} className="algorithm-back-button">
          ← Retour
        </button>
      )}
      <h1>Notre Algorithme</h1>
      
      <section className="algorithm-section">
        <h2>À quoi sert cet algorithme ?</h2>
        <p>
          Cet algorithme aide un étudiant à savoir quelles formations lui correspondent le mieux.
          Il calcule un pourcentage de chance pour chaque formation, puis les classe de la plus adaptée à la moins adaptée.
        </p>
      </section>

      <section className="algorithm-section">
        <h2>Étape 1 : on enlève les formations impossibles</h2>
        <p>
          Avant même de parler de "chances", l'algorithme élimine les formations :
        </p>
        <ul className="algorithm-list">
          <li>où il n'y a plus de place</li>
          <li>trop éloignées de chez lui</li>
        </ul>
        <p>
          Ces formations ne sont pas affichées,car elles ne sont pas réalistes.
        </p>
      </section>

      <section className="algorithm-section">
        <h2>Étape 2 : on regarde les notes de l'étudiant</h2>
        <p>
          Pour chaque formation possible, l'algorithme regarde :
        </p>
        <ul className="algorithm-list">
          <li>les matières importantes pour cette formation</li>
          <li>les notes de l'étudiant dans ces matières</li>
        </ul>
        <p>
          Plus la matière est importante et plus la note est bonne, plus le score augmente.
          A l'inverse,si la matière est moin important par rapport à la formation,le score baisse.
        </p>
      </section>

      <section className="algorithm-section">
        <h2>Étape 3 : on vérifie les prérequis</h2>
        <p>
          Certaines formations demandent un niveau minimum dans certaines matières.
        </p>
        <ul className="algorithm-list">
          <li>Si l'étudiant a le niveau → tout va bien</li>
          <li>S'il est en dessous → le score baisse</li>
        </ul>
        <p>
          Plus l'écart est grand, plus la baisse est importante.
        </p>
      </section>

      <section className="algorithm-section">
        <h2>Étape 4 : on tient compte des préférences de l'étudiant</h2>
        <p>
          L'algorithme ajoute ou enlève quelques points selon :
        </p>
        <ul className="algorithm-list">
          <li>les centres d'intérêt communs avec la formation (matières)</li>
          <li>la proximité géographique</li>
        </ul>
        <p>
          Une formation qui correspond à l'étudiant gagne des points.
        </p>
      </section>

      <section className="algorithm-section">
        <h2>Étape 5 : calcul du score final</h2>
        <p>
          Tous les éléments sont réunis :
        </p>
        <ul className="algorithm-list">
          <li>compétences</li>
          <li>prérequis</li>
          <li>préférences</li>
        </ul>
        <p>
          On obtient un score final entre 0 et 100.
        </p>
      </section>

      <section className="algorithm-section">
        <h2>Étape 6 : interprétation du score</h2>
        <p>
          Le score est transformé en retour  :
        </p>
        <div className="algorithm-classification">
          <div className="classification-item">
            <span className="classification-badge strong"> Recommandé</span>
            <span className="classification-score">75–100 %</span>
          </div>
          <div className="classification-item">
            <span className="classification-badge adapted">Adapté</span>
            <span className="classification-score">50–74 %</span>
          </div>
          <div className="classification-item">
            <span className="classification-badge reinforce">Pas trop recommandé</span>
            <span className="classification-score">Moins de 50 %</span>
          </div>
        </div>
      </section>
    </motion.div>)}

