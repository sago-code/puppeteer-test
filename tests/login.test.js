import puppeteer from "puppeteer";

describe("Login tests", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: false });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test("Login correcto", async () => {
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.type("#username", "tomsmith");
    await page.type("#password", "SuperSecretPassword!");
    await page.click("button.radius");

    const successMessage = await page.waitForSelector(".flash.success", { timeout: 5000 });
    const text = await page.evaluate(el => el.textContent, successMessage);

    // Screenshot
    await page.screenshot({ path: "screenshots/login-success.png" });

    expect(text).toContain("You logged into a secure area!");
  });

  test("Login incorrecto", async () => {
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.type("#username", "usuario_invalido");
    await page.type("#password", "clave_invalida");
    await page.click("button.radius");

    const errorMessage = await page.waitForSelector(".flash.error", { timeout: 5000 });
    const text = await page.evaluate(el => el.textContent, errorMessage);

    // Screenshot
    await page.screenshot({ path: "screenshots/login-fail.png" });

    expect(text).toContain("Your username is invalid!");
  });
});
