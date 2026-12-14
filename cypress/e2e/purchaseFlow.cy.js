/**
 * Suite E2E - Flujo de compra en SauceDemo
 *
 * Flujo cubierto:
 *   login -> validar producto y precio -> carrito -> checkout -> confirmación -> evidencia.
 *
 * Buenas prácticas aplicadas:
 *   - Datos de prueba externos (fixture) y constantes para producto y URL.
 *   - Selectores estables basados en atributos [data-test] cuando existen.
 *   - Sin cy.wait() de tiempo fijo: Cypress reintenta las aserciones automáticamente
 *     hasta que se cumplen o vence el timeout. La única espera es sobre una petición
 *     de red con alias (cy.intercept + cy.wait('@alias')), que es determinista.
 *   - Cada paso se valida con una aserción antes de continuar.
 */

const BASE_URL = 'https://www.saucedemo.com/';

const PRODUCT = {
  name: 'Test.allTheThings() T-Shirt (Red)',
  price: '$15.99',
};

describe('Purchase Flow - SauceDemo', () => {

  /**
   * Se ejecuta antes de cada test:
   *  1. Registra un intercept sobre la carga de la página de login.
   *  2. Visita el sitio.
   *  3. Espera la respuesta de esa petición (con alias) y valida que el sitio esté disponible.
   */
  beforeEach(() => {
    cy.intercept('GET', BASE_URL).as('loginPage');

    cy.visit(BASE_URL);

    cy.wait('@loginPage')
      .its('response.statusCode')
      .should('be.oneOf', [200, 304]);
  });

  it('Should complete purchase successfully for Test.allTheThings() T-Shirt (Red)', () => {
    // Datos de prueba desde cypress/fixtures/userData.json
    cy.fixture('userData').then((user) => {

      // 1. Login con credenciales válidas
      cy.get('[data-test="username"]')
        .should('be.visible')
        .type(user.username);

      cy.get('[data-test="password"]')
        .should('be.visible')
        .type(user.password, { log: false }); // La contraseña no se muestra en el log

      cy.get('[data-test="login-button"]').click();

      // 2. Redirección al catálogo
      cy.url().should('include', '/inventory.html');

      // 3. Localizar el producto, validar su precio y añadirlo al carrito
      cy.contains('.inventory_item', PRODUCT.name)
        .should('be.visible')
        .within(() => {
          cy.contains('.inventory_item_price', PRODUCT.price).should('be.visible');
          cy.contains('button', 'Add to cart').click();
        });

      // El contador del carrito debe mostrar 1 artículo
      cy.get('.shopping_cart_badge')
        .should('be.visible')
        .and('have.text', '1');

      // 4. Carrito: validar producto y precio
      cy.get('.shopping_cart_link').click();
      cy.url().should('include', '/cart.html');

      cy.contains('.cart_item', PRODUCT.name)
        .should('be.visible')
        .within(() => {
          cy.contains('.inventory_item_price', PRODUCT.price).should('be.visible');
        });

      // 5. Checkout: datos del comprador
      cy.get('[data-test="checkout"]').click();
      cy.url().should('include', '/checkout-step-one.html');

      cy.get('[data-test="firstName"]').type(user.firstName);
      cy.get('[data-test="lastName"]').type(user.lastName);
      cy.get('[data-test="postalCode"]').type(user.postalCode);
      cy.get('[data-test="continue"]').click();

      // 6. Resumen de la compra (Overview)
      cy.url().should('include', '/checkout-step-two.html');

      cy.contains('.cart_item', PRODUCT.name).should('be.visible');
      cy.contains('.inventory_item_price', PRODUCT.price).should('be.visible');

      // 7. Finalizar la compra
      cy.get('[data-test="finish"]').click();

      // 8. Confirmación de la orden y evidencia
      cy.url().should('include', '/checkout-complete.html');

      cy.contains('.complete-header', 'Thank you for your order!')
        .should('be.visible');

      cy.screenshot('CompraExitosa', {
        capture: 'viewport',
        timeout: 60000,
      });
    });
  });

});