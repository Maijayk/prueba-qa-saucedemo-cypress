# Execution Log - Flujo de Compra Automatizado (SauceDemo)

## Información General
* **Proyecto:** Automatización E2E - SauceDemo
* **Herramienta:** Cypress 16.5.1
* **Navegador:** Chrome 158 (headless)
* **Node.js:** v24.13.0
* **Comando de ejecución:** `npm test`
* **Archivo de prueba:** `cypress/e2e/purchaseFlow.cy.js`
* **Archivo de datos:** `cypress/fixtures/userData.json`
* **URL Base:** `https://www.saucedemo.com/`
* **Fecha de ejecución:** 14/12/2026
* **Estado Final:** **PASS** (1 test, 1 exitoso, 0 fallidos)

---

## Detalle Paso a Paso de la Ejecución

| Paso | Acción Ejecutada | Datos / Selector Utilizado | Validación / Aserción Esperada | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Configuración previa (`beforeEach`) | `cy.intercept('GET', BASE_URL).as('loginPage')` + `cy.visit(BASE_URL)` + `cy.wait('@loginPage')` | La petición de la página de login responde con código 200 (o 304). | PASS |
| **2** | Ingreso de credenciales y autenticación | Usuario: `standard_user` / Contraseña: `********` | Redirección exitosa a la URL `/inventory.html`. | PASS |
| **3** | Búsqueda y validación del producto | Producto: `Test.allTheThings() T-Shirt (Red)` | Producto visible en el inventario con precio exacto de `$15.99`. | PASS |
| **4** | Adición del producto al carrito | Botón `Add to cart` dentro de `.inventory_item` | El ícono del carrito actualiza su contador a `1`. | PASS |
| **5** | Navegación y verificación en el carrito | Clic en `.shopping_cart_link` | URL `/cart.html` cargada; producto y precio `$15.99` visibles en el carrito. | PASS |
| **6** | Inicio de Checkout y registro de datos | Datos tomados de `cypress/fixtures/userData.json` | Campos diligenciados correctamente y avance a `/checkout-step-two.html`. | PASS |
| **7** | Revisión del resumen de compra | Vista `Checkout: Overview` | Confirmación del producto `Test.allTheThings() T-Shirt (Red)` y valor `$15.99`. | PASS |
| **8** | Finalización de la compra | Clic en `[data-test="finish"]` | Redirección a `/checkout-complete.html` y mensaje `Thank you for your order!` visible. | PASS |
| **9** | Generación de evidencia visual | `cy.screenshot('CompraExitosa')` | Captura generada tras validar el mensaje de compra exitosa. | PASS |

---

## Manejo de esperas
* No se usan `cy.wait()` con tiempo fijo.
* Cypress reintenta cada aserción (`should`) automáticamente hasta que se cumple o vence el timeout.
* La única espera explícita es `cy.wait('@loginPage')`, sobre una petición de red con alias, que garantiza que el sitio está disponible antes de iniciar el flujo.

## Evidencia Generada
* **Captura de pantalla (entregable):** [`evidencias/CompraExitosa.png`](evidencias/CompraExitosa.png)
* Cypress genera la captura original en `cypress/screenshots/purchaseFlow.cy.js/CompraExitosa.png`
  (carpeta no versionada); la copia de `evidencias/` es la que se entrega.