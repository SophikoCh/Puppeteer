const setup = require("../utils/testSetup")
const { utils } = require('mocha');
const { LoginPage, InventoryPage, AddToCartPage, CheckOutPage, InfoInputsPage } = require('../page/LoginPage');

describe("e2e demo", () => {
    let browser, page;

    beforeEach(async () => {
        ({ browser, page } = await setup());
    });

    afterEach(async () => {
        await browser.close();
    });

    it("eShop flow", async () => {
        const loginPage = new LoginPage(page)

        await loginPage.open()
        await loginPage.login("standard_user", "secret_sauce")

        //გავხსნათ პროდუქტის დეტალები
        const inventory = new InventoryPage(page)
        await inventory.click()
        await page.reload()

        //კალათაში დამატება
        const addToCart = new AddToCartPage(page)
        await addToCart.clickToAdd()
       // await addToCart.waitForCartItem()

        //ჩექაუთი
        const checkOut = new CheckOutPage(page)
        await checkOut.clickToCheckout()    
        //await page.goto("https://www.saucedemo.com/cart.html") 
        //await page.click("#checkout")   

        //ინფორმაციის შევსება 
        const infoInputs = new InfoInputsPage(page)
        await infoInputs.enterInformation("Sopho", "Chitadze", "1221")
        await infoInputs.clickToContinue()
    })
})
