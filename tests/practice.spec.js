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
        
    })
})
