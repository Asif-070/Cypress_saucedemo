/// <reference types = "Cypress"/>

import LoginPage from '../pages/loginPage';
import InventoryPage from '../pages/inventoryPage';

const LoginPg = new LoginPage();
const InventoryPg = new InventoryPage();

describe('Inventory page', () => {

    beforeEach(() => {
        LoginPg.gotologinpage();
        LoginPg.login('standard_user', 'secret_sauce');
    });

    it('Product count verification', () => {
        cy.get(InventoryPg.prod_box).should('have.length', 6);
    });

    it('Sorting verification A-Z', () => {
        cy.get(InventoryPg.sort_dropdown).select('az');

        cy.get(InventoryPg.item_name).then(($items) => {
            const items = [...$items].map((el) => el.innerText);
            const sorted = [...items].sort((a, b) => a.localeCompare(b));
            expect(items).to.deep.equal(sorted);
        });
    });

    it('Sorting verification Z-A', () => {
        cy.get(InventoryPg.sort_dropdown).select('za');

        cy.get(InventoryPg.item_name).then(($items) => {
            const items = [...$items].map((el) => el.innerText);
            const sorted = [...items].sort((a, b) => b.localeCompare(a));
            expect(items).to.deep.equal(sorted);
        });
    });

    it('Sorting verification low-high', () => {
        cy.get(InventoryPg.sort_dropdown).select('lohi');

        cy.get(InventoryPg.item_price).then(($items) => {
            const items = [...$items].map((el) => el.innerText);
            const cleaned = items.map((item) => item.replace('$', ''));
            const numbers = cleaned.map(Number);
            const sorted = [...numbers].sort((a, b) => a - b);
            expect(numbers).to.deep.equal(sorted);
        });
    });

    it('Sorting verification high-low', () => {
        cy.get(InventoryPg.sort_dropdown).select('hilo');

        cy.get(InventoryPg.item_price).then(($items) => {
            const items = [...$items].map((el) => el.innerText);
            const cleaned = items.map((item) => item.replace('$', ''));
            const numbers = cleaned.map(Number);
            const sorted = [...numbers].sort((a, b) => b - a);
            expect(numbers).to.deep.equal(sorted);
        });
    });

});