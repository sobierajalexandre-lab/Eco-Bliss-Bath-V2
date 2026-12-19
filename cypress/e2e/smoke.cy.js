// describe = un GROUPE de tests.
// "Smoke tests" = le nom du groupe (titre affiché dans Cypress).
describe("Smoke tests", () => {
  // 1er test : le lien "Connexion" est visible sur la page d'accueil
  it("affiche le lien Connexion sur l'accueil", () => {
    // Ouvre la page d'accueil de mon site (baseUrl = localhost:4200)
    cy.visit("/");

    // Vérifie que le lien "Connexion" est visible dans le menu
    cy.contains("Connexion").should("be.visible");
  });

  // 2e test : le formulaire de connexion contient ses champs et son bouton
  it("affiche les champs et le bouton de connexion", () => {
    cy.visit("/#/login");

    cy.get('[data-cy="login-input-username"]').should("be.visible");
    cy.get('[data-cy="login-input-password"]').should("be.visible");
    cy.get('[data-cy="login-submit"]').should("be.visible");
  });

  // 3e test : une fois connecté, le bouton "Ajouter au panier" est visible
  it("affiche le bouton Ajouter au panier quand on est connecté", () => {
    // 1. Se connecter avec ma commande personnalisée (cypress/support/commands.js)
    cy.login("test2@test.fr", "testtest");

    // 2. Vérifier qu'on est connecté : le lien "Mon panier" apparaît
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");

    // 3. Ouvrir la fiche du premier produit
    cy.get('[data-cy="nav-link-products"]').click();
    cy.get('[data-cy="product-link"]').first().click();

    // 4. Vérifier le bouton d'ajout au panier et le champ de stock
    cy.get('[data-cy="detail-product-add"]').should("be.visible");
    cy.get('[data-cy="detail-product-stock"]').should("be.visible");
  });
}); // fin du groupe