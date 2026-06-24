/// <reference types = "Cypress"/>

class InventoryPage {

    constructor(){
        this.prod_box = '.inventory_item';
        this.sort_dropdown = '.product_sort_container';
        this.item_name = '.inventory_item_name';
        this.item_price = '.inventory_item_price';
        this.addtocart_btn = '.btn_inventory';
        this.cart_badge = '.shopping_cart_badge';
        this.cart_btn = '.shopping_cart_link';
    }

}

export default InventoryPage;