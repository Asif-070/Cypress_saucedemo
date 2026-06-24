/// <reference types = "Cypress"/>

class CartPage {

    constructor(){
        this.cart_item = '.cart_item';
        this.fname_tb = '#first-name';
        this.lname_tb = '#last-name';
        this.postal_tb = '#postal-code';
        this.continue_btn = '[data-test="continue"]';
        this.complt_msg = '.complete-header';
        this.error_board = '.error-message-container';
    }

    form_fillup(fname, lname, postal){
        cy.get(this.fname_tb).clear();
        if (fname !== '') cy.get(this.fname_tb).type(fname);

        cy.get(this.lname_tb).clear();
        if (lname !== '') cy.get(this.lname_tb).type(lname);

        cy.get(this.postal_tb).clear();
        if (postal !== '') cy.get(this.postal_tb).type(postal);

        cy.get(this.continue_btn).click();
    }

}

export default CartPage;