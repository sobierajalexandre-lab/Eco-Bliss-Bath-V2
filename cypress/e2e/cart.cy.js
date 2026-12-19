describe("Fonctionnel - Panier", () => {
  // Avant CHAQUE test du panier : se connecter
  beforeEach(() => {
    cy.emptyCart(); // vide le panier avant chaque test
    cy.login("test2@test.fr", "testtest");
  });

  // Test 1 : ajouter un produit en stock au panier
  it("ajoute un produit en stock au panier", () => {
    // 1. Ouvrir la fiche du produit n°5 "Poussière de lune" (en stock)
    cy.visit("/#/products/5");
    cy.get('[data-cy="detail-product-name"]').should("contain", "Poussière de lune");

    // 2. Choisir la quantité 1
    cy.get('[data-cy="detail-product-quantity"]').clear();
    cy.get('[data-cy="detail-product-quantity"]').type("1");

    // 3. Cliquer sur "Ajouter au panier"
    cy.get('[data-cy="detail-product-add"]').click();

    // 4. On arrive sur la page du panier, et le produit y est
    cy.url().should("include", "/cart");
    cy.get('[data-cy="cart-line-name"]').should("contain", "Poussière de lune");
  });

    // Test 2 : le stock diminue après l'ajout au panier
  it("le stock diminue après l'ajout au panier", () => {
    // 1. Ouvrir la fiche et lire le stock AVANT
    cy.visit("/#/products/5");
    cy.get('[data-cy="detail-product-name"]').should("contain", "Poussière de lune");

    cy.get('[data-cy="detail-product-stock"]').invoke("text").then((texteAvant) => {
      const stockAvant = parseInt(texteAvant);

      // 2. Ajouter 1 exemplaire au panier
      cy.get('[data-cy="detail-product-quantity"]').clear();
      cy.get('[data-cy="detail-product-quantity"]').type("1");
      cy.get('[data-cy="detail-product-add"]').click();
      cy.url().should("include", "/cart");

      // 3. Revenir sur la fiche et lire le stock APRÈS
      cy.visit("/#/products/5");
      cy.get('[data-cy="detail-product-name"]').should("contain", "Poussière de lune");

      cy.get('[data-cy="detail-product-stock"]').invoke("text").then((texteApres) => {
        const stockApres = parseInt(texteApres);

        // 4. Le stock doit avoir diminué de 1
        expect(stockApres).to.eq(stockAvant - 1);
      });
    });
  });

  // Test 3 : une quantité négative est refusée
  it("refuse une quantité négative", () => {
    cy.visit("/#/products/5");
    cy.get('[data-cy="detail-product-name"]').should("contain", "Poussière de lune");

    cy.get('[data-cy="detail-product-quantity"]').clear();
    cy.get('[data-cy="detail-product-quantity"]').type("-1");
    cy.get('[data-cy="detail-product-add"]').click();

     // Surveiller le chargement du panier, ouvrir la page, attendre la réponse
    cy.intercept("GET", "**/orders").as("getCart");
    cy.visit("/#/cart");
    cy.wait("@getCart");

    // Le panier doit être vide
    cy.get('[data-cy="cart-empty"]').should("be.visible");
  });

  // Test 4 : une quantité supérieure à 20 est refusée
  it("refuse une quantité supérieure à 20", () => {
    cy.visit("/#/products/5");
    cy.get('[data-cy="detail-product-name"]').should("contain", "Poussière de lune");

    cy.get('[data-cy="detail-product-quantity"]').clear();
    cy.get('[data-cy="detail-product-quantity"]').type("21");
    cy.get('[data-cy="detail-product-add"]').click();

    // Surveiller le chargement du panier, ouvrir la page, attendre la réponse
    cy.intercept("GET", "**/orders").as("getCart");
    cy.visit("/#/cart");
    cy.wait("@getCart");

    // Le panier doit être vide
    cy.get('[data-cy="cart-empty"]').should("be.visible");
  });
});