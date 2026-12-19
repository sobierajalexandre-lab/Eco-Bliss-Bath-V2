// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Commande personnalisée : se connecter par le formulaire
// Utilisation dans un test : cy.login('email', 'motdepasse')
Cypress.Commands.add("login", (email, password) => {
  cy.visit("/#/login");
  cy.get('[data-cy="login-input-username"]').type(email);
  cy.get('[data-cy="login-input-password"]').type(password);
  cy.get('[data-cy="login-submit"]').click();

  // Attend que la connexion soit terminée : le lien "Mon panier"
  // n'apparaît qu'après le rechargement de la page
  cy.get('[data-cy="nav-link-cart"]').should("be.visible");
});

// Commande personnalisée : se connecter par l'API et récupérer le token
// Utilisation dans un test : cy.apiLogin('email', 'motdepasse').then((token) => { ... })
Cypress.Commands.add("apiLogin", (email, password) => {
  return cy
    .request("POST", "http://localhost:8081/login", {
      username: email,
      password: password,
    })
    .then((response) => response.body.token);
});

// Commande personnalisée : vider le panier par l'API
// Utilisation dans un test : cy.emptyCart()
Cypress.Commands.add("emptyCart", () => {
  cy.apiLogin("test2@test.fr", "testtest").then((token) => {
    // 1. Récupérer le panier
    cy.request({
      method: "GET",
      url: "http://localhost:8081/orders",
      headers: { Authorization: "Bearer " + token },
    }).then((response) => {
      // 2. Supprimer chaque ligne du panier, une par une
      response.body.orderLines.forEach((ligne) => {
        cy.request({
          method: "DELETE",
          url: "http://localhost:8081/orders/" + ligne.id + "/delete",
          headers: { Authorization: "Bearer " + token },
        });
      });
    });
  });
});