/// <reference types = "Cypress"/>

import LoginPage from '../pages/loginPage';
import InventoryPage from '../pages/inventoryPage';
import CartPage from '../pages/cartPage';

const LoginPg = new LoginPage();
const InventoryPg = new InventoryPage();
const CartPg = new CartPage();

describe('Checkout flow', () => {

    beforeEach(() => {
        LoginPg.gotologinpage();
        LoginPg.login('standard_user', 'secret_sauce');

        cy.get(InventoryPg.addtocart_btn).eq(0).click();
        cy.get(InventoryPg.cart_btn).click();
    });

    it('Add single product', () => {
        cy.get(CartPg.cart_item).should('have.length', 1);
        cy.contains('button', 'Checkout').click();

        CartPg.form_fillup('Ben', 'Reily', '1122');

        cy.contains('button', 'Finish').click();
        cy.get(CartPg.complt_msg).should('have.text', 'Thank you for your order!');
    });

    it('checkout form validation', () => {
        cy.get(CartPg.cart_item).should('have.length', 1);
        cy.contains('button', 'Checkout').click();

        CartPg.form_fillup('', '', '');
        cy.get(CartPg.error_board).should('contain.text', 'First Name is required');

        CartPg.form_fillup('', 'Reily', '1122');
        cy.get(CartPg.error_board).should('contain.text', 'First Name is required');

        CartPg.form_fillup('Ben', '', '1122');
        cy.get(CartPg.error_board).should('contain.text', 'Last Name is required');

        CartPg.form_fillup('Ben', 'Reily', '');
        cy.get(CartPg.error_board).should('contain.text', 'Postal Code is required');
    });

});