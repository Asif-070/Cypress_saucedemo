/// <reference types = "Cypress"/>

import LoginPage from '../pages/loginPage';
import InventoryPage from '../pages/inventoryPage';
import CartPage from '../pages/cartPage';
import Navbar from '../pages/navbar';

const LoginPg = new LoginPage();
const InventoryPg = new InventoryPage();
const CartPg = new CartPage();
const NavBar = new Navbar();

describe('State validation', () => {

    it('State Validation', () => {
        LoginPg.gotologinpage();
        LoginPg.login('standard_user', 'secret_sauce');

        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.cart_badge).should('have.text', '1');
        cy.get(InventoryPg.cart_btn).click();

        cy.get(CartPg.cart_item).should('have.length', 1);

        NavBar.logout();

        LoginPg.login('standard_user', 'secret_sauce');
        cy.get(InventoryPg.cart_badge).should('have.text', '1');
        cy.get(InventoryPg.cart_btn).click();
        cy.get(CartPg.cart_item).should('have.length', 1);
    });

});