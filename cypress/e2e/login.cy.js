describe("Fonctionnel - Connexion", () => {
  it("un utilisateur connu se connecte et voit le bouton panier", () => {
    // 1. Aller sur l'accueil et cliquer sur "Connexion"
    cy.visit("/");
    cy.get('[data-cy="nav-link-login"]').click();

    // 2. La page de connexion avec le formulaire s'affiche
    cy.url().should("include", "/login");
    cy.get('[data-cy="login-form"]').should("be.visible");

    // 3 et 4. Entrer l'email et le mot de passe, puis valider
    cy.get('[data-cy="login-input-username"]').type("test2@test.fr");
    cy.get('[data-cy="login-input-password"]').type("testtest");
    cy.get('[data-cy="login-submit"]').click();

    // 5. On est connecté : le bouton "Mon panier" est visible,
    //    et le lien "Connexion" a disparu
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");
    cy.get('[data-cy="nav-link-login"]').should("not.exist");
  });

    // Test négatif : mauvais mot de passe
  it("un mauvais mot de passe affiche un message d'erreur", () => {
    cy.visit("/#/login");

    cy.get('[data-cy="login-input-username"]').type("test2@test.fr");
    cy.get('[data-cy="login-input-password"]').type("mauvaismotdepasse");
    cy.get('[data-cy="login-submit"]').click();

    cy.get('[data-cy="login-errors"]')
        .should("be.visible")
        .and("contain", "Identifiants incorrects");

    // On n'est PAS connecté : pas de bouton "Mon panier"
    cy.get('[data-cy="nav-link-cart"]').should("not.exist");
  });
});