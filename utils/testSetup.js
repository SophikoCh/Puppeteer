const puppeteer = require("puppeteer");
const mocha = require ("mocha") //Mocha automatically provides: describe, it, beforeEach, afterEach
const expect = require ("expect.js") //Only needed if your test uses assertions like: expect(value).to.be.ok();
const { setTimeout } = require ("node:timers/promises") //Not needed unless you explicitly use: await setTimeout(2000);
const { escape } = require("node:querystring") //You absolutely do not need this for Puppeteer testing. This is used for encoding URL parameters, not tests.

async function setup() {
    const browserOptions = {
        headless: false,
        timeout: 15000,
        devtools: false
    };

    const viewportOptions = {
        width: 1280,
        height: 720
    };

    const browser = await puppeteer.launch(browserOptions);
    const page = await browser.newPage();
    await page.setViewport(viewportOptions);

    return { browser, page };
}

module.exports = setup;
