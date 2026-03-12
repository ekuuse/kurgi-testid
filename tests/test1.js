const { Given, When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

const BASE_URL = "https://the-internet.herokuapp.com";

// login
Given("I am on the login page", async function () {
  await this.page.goto(`${BASE_URL}/login`, { waitUntil: "domcontentloaded" });
});

// write input
When("I enter username {string} and password {string}", async function (username, password) {
  await this.page.type("#username", username);
  await this.page.type("#password", password);
});

// click login
When("I click the login button", async function () {
  await Promise.all([
    this.page.waitForNavigation({ waitUntil: "domcontentloaded" }),
    this.page.click("button[type='submit']"),
  ]);
});

// see if message appeared
Then("I should see the message {string}", async function (expectedMessage) {
  const flashText = await this.page.$eval("#flash", (el) => el.textContent.trim());
  assert.ok(
    flashText.includes(expectedMessage),
    `Expected flash message to contain "${expectedMessage}", got: "${flashText}"`
  );
});
