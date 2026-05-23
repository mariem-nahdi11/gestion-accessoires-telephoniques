describe("Accessories E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/accessories");
  });

  it("affiche la page des accessoires", () => {
    cy.contains("Accessoires").should("be.visible");
    cy.contains("+ Ajouter").should("be.visible");
  });

  it("navigue vers le formulaire de création", () => {
    cy.contains("+ Ajouter").click();
    cy.url().should("include", "/accessories/new");
    cy.contains("Nouvel Accessoire").should("be.visible");
  });

  it("affiche le formulaire avec tous les champs", () => {
    cy.visit("/accessories/new");
    cy.get("input[name='name']").should("be.visible");
    cy.get("input[name='price']").should("be.visible");
    cy.get("input[name='stock']").should("be.visible");
    cy.get("input[name='type']").should("be.visible");
    cy.get("select[name='categoryId']").should("be.visible");
    cy.get("select[name='brandId']").should("be.visible");
  });

  it("annuler retourne à la liste", () => {
    cy.visit("/accessories/new");
    cy.contains("Annuler").click();
    cy.url().should("include", "/accessories");
  });

  it("crée un accessoire et revient à la liste", () => {
    cy.intercept("POST", "**/api/accessories", {
      statusCode: 201,
      body: { id: 99, name: "Test Coque" },
    }).as("createAccessory");
    cy.intercept("GET", "**/api/categories", { body: [{ id: 1, name: "Coques" }] });
    cy.intercept("GET", "**/api/brands", { body: [{ id: 1, name: "Samsung" }] });

    cy.visit("/accessories/new");
    cy.get("input[name='name']").type("Test Coque");
    cy.get("input[name='type']").type("Coque");
    cy.get("input[name='price']").type("19.99");
    cy.get("input[name='stock']").type("10");
    cy.contains("Créer").click();

    cy.wait("@createAccessory");
    cy.url().should("include", "/accessories");
  });

  it("affiche les accessoires dans le tableau", () => {
    cy.intercept("GET", "**/api/accessories", {
      body: [
        { id: 1, name: "Coque Samsung", type: "Coque", price: 15.99, stock: 20,
          category: { name: "Coques" }, brand: { name: "Samsung" } },
      ],
    }).as("getAccessories");

    cy.visit("/accessories");
    cy.wait("@getAccessories");
    cy.contains("Coque Samsung").should("be.visible");
    cy.contains("15.99").should("be.visible");
  });
});