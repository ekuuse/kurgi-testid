const { Given, When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

const BASE_URL = "https://the-internet.herokuapp.com";

Given("I am on the dropdown page", async function () {
  await this.page.goto(`${BASE_URL}/dropdown`, { waitUntil: "domcontentloaded" });
});

When("I select {string} from the dropdown", async function (optionText) {
  await this.page.select("#dropdown", optionText === "Option 1" ? "1" : "2");
});

Then("{string} should be the selected option", async function (expectedText) {
  const selected = await this.page.$eval(
    "#dropdown option:checked",
    (el) => el.textContent.trim()
  ); // ai bullshit but works better than whatever i wouldve tried
  assert.strictEqual(selected, expectedText, `Expected "${expectedText}" to be selected, got "${selected}"`);
});
