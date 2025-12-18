# ParcourStup

Solution d'aide à l'orientation scolaire pour l'optimisation des vœux Parcoursup. Le système analyse les résultats académiques et les préférences individuelles pour proposer des recommandations de formations adaptées.

## Présentation

ParcourStup permet aux étudiants de simuler leur admission dans différentes formations. L'application traite les notes par matière et les croise avec les critères spécifiques de chaque établissement (coefficients, prérequis, capacité d'accueil). Elle intègre également des paramètres logistiques tels que le budget et la distance géographique.

## Fonctionnalités

- Saisie et gestion du dossier académique (notes par matière).
- Moteur de recommandation basé sur un calcul de score de compatibilité.
- Filtrage par critères financiers et géographiques.
- Interface utilisateur conforme aux standards graphiques de l'administration française.
- Dashboard d'administration pour la gestion des formations par les établissements.
- Cartographie interactive des vœux.

## Stack Technique

- Frontend : React.js, TypeScript, Vite.
- Gestion des animations : Framer Motion.
- Backend et Authentification : Supabase (PostgreSQL).
- Traitement de données : Scripts Python.

## Installation

### Prérequis

- Node.js (version 18 ou supérieure)
- Instance Supabase configurée

### Procédure

1. Installation des dépendances :
   ```bash
   npm install
   ```

2. Configuration des variables d'environnement (fichier .env) :
   ```env
   VITE_SUPABASE_URL=votre_url_supabase
   VITE_SUPABASE_ANON_KEY=votre_cle_anon_supabase
   ```

3. Démarrage du serveur de développement :
   ```bash
   npm run dev
   ```

## Algorithme de recommandation

La recommandation repose sur un score calculé dynamiquement :
- Analyse des compétences : Pondération des notes de l'étudiant selon les coefficients de la formation.
- Vérification des prérequis : Application de malus en cas de notes inférieures aux seuils exigés.
- Adéquation des préférences : Bonus accordés selon le mode d'enseignement et les centres d'intérêt.
- Filtres restrictifs : Exclusion automatique des formations dépassant le budget ou la distance maximale définie.

## Administration

Un script est disponible pour la création de comptes administrateurs :
```bash
node scripts/create-admin.js
```
Les comptes administrateurs permettent aux établissements de piloter leurs données directement depuis l'interface.

## Structure du projet

- src/components : Composants d'interface (Auth, Formulaires, Sélecteurs).
- src/lib : Logique de l'algorithme et client de base de données.
- src/data : Définitions statiques des matières et formations.
- scripts : Outils de maintenance et d'administration.
- public : Datasets de référence et ressources statiques.
