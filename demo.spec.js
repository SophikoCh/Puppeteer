const puppeteer = require ("puppeteer")
const mocha = require ("mocha")
const expect = require ("expect.js")
const { setTimeout } = require ("node:timers/promises")
const { escape } = require("node:querystring")

const LoginPage = require("../page/LoginPage")

describe ("Puppeteer demo", () => {
    let browser
    let page
    
    let browserOptions = {
        headless: false,
        timeout: 15000,
        devtools: false
    }

    let viewportOptions = {
        width: 1280,
        height: 720
    }

    beforeEach(async () => {
        browser = await puppeteer.launch(browserOptions)
        page = await browser.newPage()
        await page.setViewport(viewportOptions)
    })

    afterEach(async () => {
        await browser.close()
    })

//პირველი მცდელობა
    // it("Browser Actions", async () => {
    //     await page.goto("https://example.com/")
    //     c


    //     const pageTitle = await page.title()
    //     const pageUrl = await page.url()

    //     //ვიყენებთ მხოლოდ სატესტ. გარემოზე
    //     // await page.evaluate(() =>{
    //     //     debugger
    //     // })

    //     expect(pageTitle).to.contain("Example Domain")
    //     expect(pageUrl).to.contain("example.com")
    //     await page.waitForSelector("h1")
    // })

    it.only("Web elements - Inputs, Buttons", async () => {
        //await page.goto("https://www.saucedemo.com/")
        //let LoginPage = new LoginPage(page)

        //await LoginPage.open()
        //await page.waitForSelector(".login_container")

        //await LoginPage.login("standard_user", "secret_sauce")
        //await page.type('input[placeholder="Username"]', "username", {delay: 200})
        //await page.type('#password', "password")
        //await page.click('[data-test="login-button"]')
        //await page.waitForSelector('.error')
    })

    it("Multimedia", async () => {
        await page.goto("https://www.saucedemo.com/")
        await page.waitForSelector("form")

        await page.screenshot({ path: "MyScreenshot.png"})
        await page.pdf({path: "my-pdf.pdf"})
    })

    it("Device Emulation", async () => {
        const {KnownDevices} = require("puppeteer")
        const iPhone = KnownDevices["iPhone 15 Pro Max"]

        await page.emulate(iPhone)
        await page.goto("https://www.saucedemo.com/")

        console.log(KnownDevices["iPhone 15 Pro Max"])
    })

    it("File Upload", async () =>{
        await page.goto("https://qa-automation-practice.netlify.app/file-upload")

        const fileInput = await page.$("input[type='file']")
        const fileToUpload = "text.txt"

        await fileInput.uploadFile(fileToUpload)
        await page.click("button[type='submit']")
        await page.waitForSelector("#file_upload_response")
    })
})