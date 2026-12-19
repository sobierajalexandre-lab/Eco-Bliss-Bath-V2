# Eco Bliss Bath – Tests automatisés avec Cypress

Tests automatisés de la boutique en ligne Eco Bliss Bath, écrits en JavaScript avec Cypress.

## Ce qui est testé

| Fichier | Contenu | Tests |
| --- | --- | --- |
| `cypress/e2e/api.cy.js` | Tests de l'API : connexion, produits, panier, avis | 8 |
| `cypress/e2e/smoke.cy.js` | Smoke tests : présence des éléments essentiels | 3 |
| `cypress/e2e/xss.cy.js` | Recherche d'une faille XSS dans les commentaires | 1 |
| `cypress/e2e/login.cy.js` | Test fonctionnel : connexion | 2 |
| `cypress/e2e/cart.cy.js` | Test fonctionnel : panier | 4 |

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Node.js](https://nodejs.org/) (version 20 ou plus)
- [Git](https://git-scm.com/)

## Installation

### 1. Récupérer le projet

```bash
git clone https://github.com/sobierajalexandre-lab/Eco-Bliss-Bath-V2.git
cd Eco-Bliss-Bath-V2
```

### 2. Démarrer l'API et la base de données

Lancez Docker Desktop, puis :

```bash
docker compose up -d
```

L'API est disponible sur http://localhost:8081.
Sa documentation (Swagger) est sur http://localhost:8081/api/doc.

### 3. Démarrer le site

```bash
cd frontend
npm install
npm start
```

Le site est disponible sur http://localhost:4200.
Laissez ce terminal ouvert pendant les tests.

### 4. Installer Cypress

Dans un nouveau terminal, à la racine du projet :

```bash
npm install
```

## Lancer les tests

L'API et le site doivent être démarrés.

### Avec l'interface Cypress

```bash
npx cypress open
```

Choisissez **E2E Testing**, puis un navigateur, puis le fichier de test à lancer.

### En ligne de commande (tous les tests)

```bash
npx cypress run
```

## Générer le rapport

Le rapport HTML est généré automatiquement à chaque lancement de :

```bash
npx cypress run
```

Ouvrez ensuite le fichier `cypress/reports/index.html` dans un navigateur.
Les captures d'écran des tests en échec sont incluses dans le rapport.

## Remettre la base de données à zéro

Les tests ajoutent des données (avis, paniers). Pour repartir d'une base propre :

```bash
docker compose down
Remove-Item -Recurse -Force mysql
docker compose up -d
```

Sous macOS ou Linux, remplacez la 2e ligne par `rm -rf mysql`.

## Données de test

Utilisateur de test : `test2@test.fr` / `testtest`

## Auteur

Alexandre Sobieraj – Projet OpenClassrooms « Automatisez des tests pour une boutique en ligne »