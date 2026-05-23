describe("Categories E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/categories");
  });

  it("affiche la page des catégories", () => {
    cy.contains("Catégories").should("be.visible");
    cy.contains("+ Ajouter").should("be.visible");
  });

  it("navigue vers le formulaire de création", () => {
    cy.contains("+ Ajouter").click();
    cy.url().should("include", "/categories/new");
    cy.contains("Nouvelle Catégorie").should("be.visible");
  });

  it("affiche le formulaire avec tous les champs", () => {
    cy.visit("/categories/new");
    cy.get("input[name='name']").should("be.visible");
    cy.get("textarea[name='description']").should("be.visible");
  });

  it("annuler retourne à la liste", () => {
    cy.visit("/categories/new");
    cy.contains("Annuler").click();
    cy.url().should("include", "/categories");
  });

  it("crée une catégorie et revient à la liste", () => {
    cy.intercept("POST", "**/api/categories", {
      statusCode: 201,
      body: { id: 5, name: "Coques" },
    }).as("createCategory");

    cy.visit("/categories/new");
    cy.get("input[name='name']").type("Coques");
    cy.get("textarea[name='description']").type("Coques de protection");
    cy.contains("Créer").click();

    cy.wait("@createCategory");
    cy.url().should("include", "/categories");
  });

  it("affiche les catégories dans le tableau", () => {
    cy.intercept("GET", "**/api/categories", {
      body: [{ id: 1, name: "Coques", description: "Protection téléphone" }],
    }).as("getCategories");

    cy.visit("/categories");
    cy.wait("@getCategories");
    cy.contains("Coques").should("be.visible");
  });

  it("modifie une catégorie", () => {
    cy.intercept("GET", "**/api/categories", {
      body: [{ id: 1, name: "Coques", description: "Protection" }],
    });
    cy.intercept("GET", "**/api/categories/1", {
      body: { id: 1, name: "Coques", description: "Protection" },
    });
    cy.intercept("PUT", "**/api/categories/1", {
      statusCode: 200,
      body: { id: 1, name: "Coques Pro" },
    }).as("updateCategory");

    cy.visit("/categories");
    cy.contains("Modifier").first().click();
    cy.url().should("include", "/edit");
    cy.get("input[name='name']").clear().type("Coques Pro");
    cy.contains("Sauvegarder").click();
    cy.wait("@updateCategory");
    cy.url().should("include", "/categories");
  });
});