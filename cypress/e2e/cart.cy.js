/// <reference types = "Cypress"/>

import LoginPage from '../pages/loginPage';
import InventoryPage from '../pages/inventoryPage';
import CartPage from '../pages/cartPage';

const LoginPg = new LoginPage();
const InventoryPg = new InventoryPage();
const CartPg = new CartPage();

describe('Add to cart', () => {

    beforeEach(() => {
        LoginPg.gotologinpage();
        LoginPg.login('standard_user', 'secret_sauce');
    });

    it('Add single product', () => {
        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.cart_badge).should('have.text', '1');
        cy.get(InventoryPg.cart_btn).click();

        cy.get(CartPg.cart_item).should('have.length', 1);
    });

    it('Add multiple product', () => {
        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.addtocart_btn).eq(1).click();
        cy.get(InventoryPg.addtocart_btn).eq(2).click();
        cy.get(InventoryPg.cart_badge).should('have.text', '3');
        cy.get(InventoryPg.cart_btn).click();

        cy.get(CartPg.cart_item).should('have.length', 3);
    });

    it('Item removal check', () => {
        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.addtocart_btn).eq(1).click();
        cy.get(InventoryPg.addtocart_btn).eq(2).click();
        cy.get(InventoryPg.cart_badge).should('have.text', '3');
        cy.get(InventoryPg.cart_btn).click();

        cy.get(CartPg.cart_item).should('have.length', 3);

        cy.go('back');

        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.cart_badge).should('have.text', '2');
        cy.get(InventoryPg.cart_btn).click();

        cy.get(CartPg.cart_item).should('have.length', 2);
    });

    it('Cart persistence check', () => {
        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.cart_badge).should('have.text', '1');
        cy.get(InventoryPg.cart_btn).click();
        cy.go('back');
        cy.get(InventoryPg.item_name).eq(0).click();
        cy.get('.back').should('have.text', 'Back to products');
        cy.go('back');
        cy.get(InventoryPg.cart_badge).should('have.text', '1');
    });

});