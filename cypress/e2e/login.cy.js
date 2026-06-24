/// <reference types = "Cypress"/>

import LoginPage from '../pages/loginPage';

const LoginPg = new LoginPage();

describe('Login functionality', () => {

    it('Valid user login', () => {
        LoginPg.gotologinpage();
        LoginPg.login('standard_user', 'secret_sauce');

        cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');
        cy.get(LoginPg.nxtpage_assertion).should('have.text', 'Products');
    });

    it('Invalid user login', () => {
        LoginPg.gotologinpage();
        LoginPg.login('invalid_user', 'hot_sauce');

        cy.get(LoginPg.error_assertion).should('contain.text', 'Epic sadface');
    });

    it('Empty credential login', () => {
        LoginPg.gotologinpage();
        LoginPg.login('', '');

        cy.get(LoginPg.error_assertion).should('contain.text', 'Username is required');

        LoginPg.login('', 'hot_sauce');

        cy.get(LoginPg.error_assertion).should('contain.text', 'Username is required');

        LoginPg.login('empty_user', '');

        cy.get(LoginPg.error_assertion).should('contain.text', 'Password is required');
    });

    it('Locked out user login', () => {
        LoginPg.gotologinpage();
        LoginPg.login('locked_out_user', 'secret_sauce');

        cy.get(LoginPg.error_assertion).should('contain.text', 'Epic sadface');
    });

    it('Delayed user login', () => {
        LoginPg.gotologinpage();
        LoginPg.login('performance_glitch_user', 'secret_sauce');

        cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');
        cy.get(LoginPg.nxtpage_assertion).should('have.text', 'Products');
    });

});