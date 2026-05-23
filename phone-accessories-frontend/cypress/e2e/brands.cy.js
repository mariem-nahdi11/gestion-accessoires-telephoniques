describe("Brands E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/brands");
  });

  it("affiche la page des marques", () => {
    cy.contains("Marques").should("be.visible");
    cy.contains("+ Ajouter").should("be.visible");
  });

  it("navigue vers le formulaire de création", () => {
    cy.contains("+ Ajouter").click();
    cy.url().should("include", "/brands/new");
    cy.contains("Nouvelle Marque").should("be.visible");
  });

  it("affiche le formulaire avec tous les champs", () => {
    cy.visit("/brands/new");
    cy.get("input[name='name']").should("be.visible");
    cy.get("textarea[name='description']").should("be.visible");
  });

  it("annuler retourne à la liste", () => {
    cy.visit("/brands/new");
    cy.contains("Annuler").click();
    cy.url().should("include", "/brands");
  });

  it("crée une marque et revient à la liste", () => {
    cy.intercept("POST", "**/api/brands", {
      statusCode: 201,
      body: { id: 3, name: "Apple" },
    }).as("createBrand");

    cy.visit("/brands/new");
    cy.get("input[name='name']").type("Apple");
    cy.get("textarea[name='description']").type("Marque Apple Inc.");
    cy.contains("Créer").click();

    cy.wait("@createBrand");
    cy.url().should("include", "/brands");
  });

  it("affiche les marques dans le tableau", () => {
    cy.intercept("GET", "**/api/brands", {
      body: [{ id: 1, name: "Samsung", description: "Samsung Electronics" }],
    }).as("getBrands");

    cy.visit("/brands");
    cy.wait("@getBrands");
    cy.contains("Samsung").should("be.visible");
  });

  it("modifie une marque", () => {
    cy.intercept("GET", "**/api/brands", {
      body: [{ id: 1, name: "Samsung", description: "Samsung Electronics" }],
    });
    cy.intercept("GET", "**/api/brands/1", {
      body: { id: 1, name: "Samsung", description: "Samsung Electronics" },
    });
    cy.intercept("PUT", "**/api/brands/1", {
      statusCode: 200,
      body: { id: 1, name: "Samsung Pro" },
    }).as("updateBrand");

    cy.visit("/brands");
    cy.contains("Modifier").first().click();
    cy.url().should("include", "/edit");
    cy.get("input[name='name']").clear().type("Samsung Pro");
    cy.contains("Sauvegarder").click();
    cy.wait("@updateBrand");
    cy.url().should("include", "/brands");
  });
});