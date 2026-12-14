/**
 * Suite de pruebas E2E - Flujo de compra en SauceDemo
 * @description Automatiza el inicio de sesión, validación de producto y precio,
 * adición al carrito, checkout completo y captura de evidencia final.
 */
describe('Purchase Flow - SauceDemo', () => {

  // Configuración previa a cada escenario de prueba
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Should complete purchase successfully for Test.allTheThings() T-Shirt (Red)', () => {
    // Cargar datos de prueba desde cypress/fixtures/userData.json
    cy.fixture('userData').then((user) => {

      // 1. Iniciar sesión con credenciales válidas
      cy.get('[data-test="username"]')
        .should('be.visible')
        .type(user.username);

      cy.get('[data-test="password"]')
        .should('be.visible')
        .type(user.password, { log: false }); // Oculta la contraseña en el log

      cy.get('[data-test="login-button"]')
        .click();

      // 2. Validar redirección exitosa al catálogo de productos
      cy.url()
        .should('include', '/inventory.html');

      // 3. Localizar el producto, verificar su precio ($15.99) y añadirlo al carrito
      cy.contains('.inventory_item', 'Test.allTheThings() T-Shirt (Red)')
        .should('be.visible')
        .within(() => {
          cy.contains('.inventory_item_price', '$15.99')
            .should('be.visible');

          cy.contains('button', 'Add to cart')
            .click();
        });

      // Validar que el contador del carrito muestre 1 artículo
      cy.get('.shopping_cart_badge')
        .should('be.visible')
        .and('have.text', '1');

      // 4. Ingresar al carrito y validar el producto seleccionado
      cy.get('.shopping_cart_link')
        .click();

      cy.url()
        .should('include', '/cart.html');

      cy.contains('.cart_item', 'Test.allTheThings() T-Shirt (Red)')
        .should('be.visible')
        .within(() => {
          cy.contains('.inventory_item_price', '$15.99')
            .should('be.visible');
        });

      // 5. Proceder al checkout y diligenciar datos del comprador
      cy.get('[data-test="checkout"]')
        .click();

      cy.url()
        .should('include', '/checkout-step-one.html');

      cy.get('[data-test="firstName"]')
        .type(user.firstName);

      cy.get('[data-test="lastName"]')
        .type(user.lastName);

      cy.get('[data-test="postalCode"]')
        .type(user.postalCode);

      cy.get('[data-test="continue"]')
        .click();

      // 6. Validar resumen de compra (Overview)
      cy.url()
        .should('include', '/checkout-step-two.html');

      cy.contains('.cart_item', 'Test.allTheThings() T-Shirt (Red)')
        .should('be.visible');

      cy.contains('.inventory_item_price', '$15.99')
        .should('be.visible');

      // 7. Finalizar la compra
      cy.get('[data-test="finish"]')
        .click();

      // 8. Validar confirmación de orden exitosa y capturar evidencia
      cy.url()
        .should('include', '/checkout-complete.html');

      cy.contains('.complete-header', 'Thank you for your order!')
        .should('be.visible');

      cy.screenshot('CompraExitosa', {
        capture: 'viewport',
        timeout: 60000
      });
    });
  });

});