/// <reference types = "Cypress"/>

class LoginPage {

    constructor(){
        this.username_tb = '[data-test="username"]';
        this.password_tb = '[data-test="password"]';
        this.login_btn = '[data-test="login-button"]';

        this.nxtpage_assertion = 'span.title';
        this.error_assertion = '.error-message-container h3';
    }

    gotologinpage(){
        cy.visit('https://www.saucedemo.com/');
    }

    login(user_name, pass_name){
        cy.get(this.username_tb).clear().type(user_name === '' ? '{esc}' : user_name);
        cy.get(this.password_tb).clear().type(pass_name === '' ? '{esc}' : pass_name);
        cy.get(this.login_btn).click();
    }

}

export default LoginPage;