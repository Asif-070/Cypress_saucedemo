/// <reference types = "Cypress"/>

import LoginPage from '../pages/loginPage';
import Navbar from '../pages/navbar';

const LoginPg = new LoginPage();
const NavBar = new Navbar();

describe('Route validation', () => {

    it('State Validation', () => {
        LoginPg.gotologinpage();

        cy.visit('https://www.saucedemo.com/inventory.html', { failOnStatusCode: false });
        cy.url().should('eq', 'https://www.saucedemo.com/');
        cy.visit('https://www.saucedemo.com/cart.html', { failOnStatusCode: false });
        cy.url().should('eq', 'https://www.saucedemo.com/');
        cy.visit('https://www.saucedemo.com/checkout-step-one.html', { failOnStatusCode: false });
        cy.url().should('eq', 'https://www.saucedemo.com/');

        LoginPg.login('standard_user', 'secret_sauce');

        cy.visit('https://www.saucedemo.com/inventory.html', { failOnStatusCode: false });
        cy.url().should('match', /inventory\.html/);
        cy.visit('https://www.saucedemo.com/cart.html', { failOnStatusCode: false });
        cy.url().should('match', /cart\.html/);
        cy.visit('https://www.saucedemo.com/checkout-step-one.html', { failOnStatusCode: false });
        cy.url().should('match', /checkout-step-one\.html/);

        NavBar.logout();

        cy.visit('https://www.saucedemo.com/inventory.html', { failOnStatusCode: false });
        cy.url().should('eq', 'https://www.saucedemo.com/');
        cy.visit('https://www.saucedemo.com/cart.html', { failOnStatusCode: false });
        cy.url().should('eq', 'https://www.saucedemo.com/');
        cy.visit('https://www.saucedemo.com/checkout-step-one.html', { failOnStatusCode: false });
        cy.url().should('eq', 'https://www.saucedemo.com/');
    });

});