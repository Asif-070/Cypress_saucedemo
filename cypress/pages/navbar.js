/// <reference types = "Cypress"/>

class Navbar {

    constructor(){
        this.burger_menu = '#react-burger-menu-btn';
        this.logout_btn = '#logout_sidebar_link';
    }

    logout(){
        cy.get(this.burger_menu).click();
        cy.get(this.logout_btn).click();
    }

}

export default Navbar;