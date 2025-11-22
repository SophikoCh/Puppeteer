const setup = require("../utils/testSetup")

test('Full page snapshot', async ()=>{
    await page.goto("https://example.com/")
    await page.waitForSelecto('h1')
    const image = await page.screenshot()
    expect(image).toMatchImageSnapshot({
        failureTresholdType: 'pixel',
        failureTreshold: 500
    })
})
