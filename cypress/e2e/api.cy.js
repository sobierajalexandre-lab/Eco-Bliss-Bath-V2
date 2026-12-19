describe("Tests API", () => {
  // Test 1 : récupérer la fiche d'un produit précis (ici le produit n°5)
  it("GET /products/{id} renvoie la fiche du produit", () => {
    // Envoie la requête GET directement à l'API (port 8081, pas le site)
    cy.request("GET", "http://localhost:8081/products/5").then((response) => {
      // Le code de réponse doit être 200 (succès)
      expect(response.status).to.eq(200);

      // Le body doit contenir le bon produit
      expect(response.body.id).to.eq(5);
      expect(response.body).to.have.property("name");
      expect(response.body).to.have.property("price");
    });
  });

    // Test 2 : accès au panier sans être connecté -> doit être refusé (403)
  it("GET /orders sans être connecté renvoie 403", () => {
    cy.request({
      method: "GET",
      url: "http://localhost:8081/orders",
      // Par défaut, Cypress arrête le test si l'API renvoie une erreur (4xx/5xx).
      // Ici on VEUT une erreur, donc on lui dit de ne pas s'arrêter.
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(403);
    });
  });
    // Test 3 : connexion avec un utilisateur inconnu -> 401
  it("POST /login avec un utilisateur inconnu renvoie 401", () => {
    cy.request({
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "inconnu@test.fr", password: "faux" },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  // Test 4 : connexion avec un utilisateur connu -> 200 + un token
  it("POST /login avec un utilisateur connu renvoie 200", () => {
    cy.request({
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "test2@test.fr", password: "testtest" },
    }).then((response) => {
      expect(response.status).to.eq(200);
      // L'API renvoie un "token" : le badge qui prouve qu'on est connecté
      expect(response.body).to.have.property("token");
    });
  });
  
    // Test 5 : connecté, GET /orders renvoie le panier
  it("GET /orders connecté renvoie la liste des produits du panier", () => {
    cy.apiLogin("test2@test.fr", "testtest").then((token) => {
      cy.request({
        method: "GET",
        url: "http://localhost:8081/orders",
        headers: { Authorization: "Bearer " + token },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("orderLines");
        expect(response.body.orderLines).to.be.an("array");
      });
    });
  });

    // Test 6 : ajouter un produit disponible au panier
  it("PUT /orders/add ajoute un produit disponible au panier", () => {
    cy.apiLogin("test2@test.fr", "testtest").then((token) => {
      cy.request({
        method: "PUT",
        url: "http://localhost:8081/orders/add",
        headers: { Authorization: "Bearer " + token },
        body: { product: 5, quantity: 1 },
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });

    // Test 7 : ajouter un produit en rupture de stock -> doit être refusé
  it("PUT /orders/add refuse un produit en rupture de stock", () => {
    cy.apiLogin("test2@test.fr", "testtest").then((token) => {
      cy.request({
        method: "PUT",
        url: "http://localhost:8081/orders/add",
        headers: { Authorization: "Bearer " + token },
        body: { product: 4, quantity: 1 }, // produit n°4 : stock à 0
        failOnStatusCode: false,
      }).then((response) => {
        // Un code d'erreur "client" est compris entre 400 et 499
        expect(response.status).to.be.within(400, 499);
      });
    });
  });

    // Test 8 : ajouter un avis
  it("POST /reviews ajoute un avis", () => {
    cy.apiLogin("test2@test.fr", "testtest").then((token) => {
      cy.request({
        method: "POST",
        url: "http://localhost:8081/reviews",
        headers: { Authorization: "Bearer " + token },
        body: {
          title: "Super savon",
          comment: "Très agréable, je recommande.",
          rating: 5,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        // L'API renvoie l'avis créé : on vérifie qu'il correspond
        expect(response.body.title).to.eq("Super savon");
        expect(response.body.rating).to.eq(5);
      });
    });
  });
});