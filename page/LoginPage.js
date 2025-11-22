class LoginPage {
    constructor(page){
        this.page = page
        this.WEB_URL="https://www.saucedemo.com/"
        this.USERNAME = "#user-name"
        this.PASSWORD = "#password"
        this.BUTTON = "#login-button"
        this.lOGIN_CONTAINER = ".login_container"
    }
    async open () {
        await this.page.goto( this.WEB_URL)
        await this.page.waitForSelector(this.lOGIN_CONTAINER)
    }

    async login (username, password) {
        await this.page.type(this.USERNAME,username)
        await this.page.type(this.PASSWORD,password )
        await this.page.click(this.BUTTON)
    }
}


class InventoryPage {
    constructor (page) {
        this.page = page
        this.ITEM_DETAIL = ("#item_4_title_link")
    }

    async click (){
        await this.page.click(this.ITEM_DETAIL)
    }
}

class AddToCartPage {
    constructor(page){
        this.page = page
        this.ADD_TO_CART = ("#add-to-cart")
        this.GO_TO_CART = ("#shopping_cart_container")
        this.PRODACT_LABLE = (".cart_item")
    }
    async clickToAdd (){
        await this.page.waitForSelector(this.ADD_TO_CART)
        await this.page.click(this.ADD_TO_CART)
        await this.page.click(this.GO_TO_CART)
    }

    async waitForCartItem() {
        await this.page.waitForSelector(this.PRODACT_LABLE)
    }
}

class CheckOutPage{
    constructor(page){
        this.page = page 
        this.CHECKOUT_BUTTON = ("#checkout")
    }
    async clickToCheckout() {
        await this.page.waitForSelector(this.CHECKOUT_BUTTON)
        await this.page.click(this.CHECKOUT_BUTTON)
    }
}

class InfoInputsPage {
    constructor(page){
        this.page = page
        this.FIRST_NAME = ("#first-name")
        this.LAST_NAME = ("#last-name")
        this.POST_CODE = ("#postal-code")
        this.SUBMIT_BUTTON = ("#continue")
    }
    async enterInformation(firstName, lastName, postCode){
        await this.page.waitForSelector(this.FIRST_NAME)
        //await this.page.waitForSelector(this.LAST_NAME)
        //await this.page.waitForSelector(this.POST_CODE)

        await this.page.type(this.FIRST_NAME, firstName)
        await this.page.type(this.LAST_NAME, lastName)
        await this.page.type(this.POST_CODE, postCode)
    }

    async clickToContinue (){
        await this.page.waitForSelector(this.SUBMIT_BUTTON)
        await this.page.click(this.SUBMIT_BUTTON)
    }
}

module.exports = {
  LoginPage,
  InventoryPage,
  AddToCartPage,
  CheckOutPage,
  InfoInputsPage
};
