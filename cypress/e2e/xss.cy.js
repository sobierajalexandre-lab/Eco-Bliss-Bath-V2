describe("Sécurité - Faille XSS", () => {
  it("le code JavaScript d'un commentaire n'est pas exécuté", () => {
    // On place un "espion" qui note chaque alerte que le site essaie d'ouvrir
    const espion = cy.stub();
    cy.on("window:alert", espion);

    // 1. Se connecter
    cy.login("test2@test.fr", "testtest");

    // 2. Aller sur la page Avis
    cy.get('[data-cy="nav-link-reviews"]').click();

    // 3. Remplir le formulaire avec le code piégé
    cy.get('[data-cy="review-input-rating-images"] img').first().click(); // 1 étoile
    cy.get('[data-cy="review-input-title"]').type("Test XSS Cypress");
    cy.get('[data-cy="review-input-comment"]').type(
      `<img src="x" onerror="alert('XSS')">`
    );
    cy.get('[data-cy="review-submit"]').click();

    // 4. L'avis doit apparaître dans la liste
    cy.contains("Test XSS Cypress").should("be.visible");

    // 5. L'espion ne doit avoir vu AUCUNE alerte
    cy.wrap(espion).should("not.have.been.called");
  });
});