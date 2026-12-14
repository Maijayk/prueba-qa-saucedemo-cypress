# Prueba técnica QA - Flujo de compra en SauceDemo

Automatización end-to-end con **Cypress** del flujo de compra en https://www.saucedemo.com/

## Qué automatiza

1. Ingresa al sitio.
2. Inicia sesión con `standard_user` / `secret_sauce`.
3. Selecciona el producto **Test.allTheThings() T-Shirt (Red)** y valida su precio (**$15.99**).
4. Lo añade al carrito y completa el checkout (datos del comprador, resumen y finalización).
5. Valida el mensaje **"Thank you for your order!"** y toma una captura de pantalla como evidencia.

## Requisitos

- [Node.js](https://nodejs.org/) (probado con v24.13.0)
- Google Chrome instalado
- Git (para clonar el repositorio)

## Instalación

```bash
git clone https://github.com/Maijayk/prueba-qa-saucedemo-cypress.git
cd prueba-qa-saucedemo-cypress
npm install
```

## Ejecución

Modo sin interfaz (headless, con Chrome):

```bash
npm test
```

Modo interactivo (abre la interfaz de Cypress):

```bash
npm run cypress:open
```

## Estructura del proyecto

```
cypress/
  e2e/purchaseFlow.cy.js    Test del flujo de compra
  fixtures/userData.json    Datos de prueba (credenciales y datos del comprador)
evidencias/
  CompraExitosa.png         Captura de la compra exitosa
package.json                Dependencias y scripts
```

## Evidencia

La captura de pantalla que confirma la compra exitosa está en
[`evidencias/CompraExitosa.png`](evidencias/CompraExitosa.png).

> Al ejecutar `npm test`, Cypress genera una nueva captura en `cypress/screenshots/`
> (esa carpeta no se versiona).

## Notas

- Las credenciales son las públicas del sitio de práctica SauceDemo.
- Versión de Cypress: la indicada en `package.json` (16.x).