const puppeteer = require("puppeteer")
const { percySnapshots } = require ('@percy/puppeteer')

describe ("percy visual test", async ()=> {
    let browser
    let page

    beforeAll(async function () {
        browser = await puppeteer.launch({headless: true })
        page = await browser.newPage()
    })

    afterAll(async function () {
        await browser.close()
    })

    test("full page percy snapshoot", async () => {
        await page.goto('https://example.com/')
        await page.waitFor(1000)
        await percySnapshots(page, 'Example Page')
    })
})