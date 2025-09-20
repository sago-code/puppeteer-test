import puppeteer from "puppeteer";

describe("Logout test", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: false });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test("Logout después de login", async () => {
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.type("#username", "tomsmith");
    await page.type("#password", "SuperSecretPassword!");
    await page.click("button.radius");

    await page.waitForSelector(".flash.success");

    await page.click("a.button.secondary.radius");

    const logoutMessage = await page.waitForSelector(".flash.success");
    const text = await page.evaluate(el => el.textContent, logoutMessage);

    // Screenshot
    await page.screenshot({ path: "screenshots/logout.png" });

    expect(text).toContain("You logged out of the secure area!");
  });
});
