const { Given, When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

const BASE_URL = "https://the-internet.herokuapp.com";

// page open yep
Given("I am on the checkboxes page", async function () {
  await this.page.goto(`${BASE_URL}/checkboxes`, { waitUntil: "domcontentloaded" });
});

// check if first checkbox is unchecked
Then("the first checkbox should be unchecked", async function () {
  const checked = await this.page.$eval(
    "#checkboxes input:nth-of-type(1)",
    (el) => el.checked
  );
  assert.strictEqual(checked, false, "Expected first checkbox to be unchecked");
});

// check if first checkbox is checked
Then("the first checkbox should be checked", async function () {
  const checked = await this.page.$eval(
    "#checkboxes input:nth-of-type(1)",
    (el) => el.checked
  );
  assert.strictEqual(checked, true, "Expected first checkbox to be checked");
});

When("I check the first checkbox", async function () {
  await this.page.click("#checkboxes input:nth-of-type(1)");
});

Then("the second checkbox should be checked", async function () {
  const checked = await this.page.$eval(
    "#checkboxes input:nth-of-type(2)",
    (el) => el.checked
  );
  assert.strictEqual(checked, true, "Expected second checkbox to be checked");
});

When("I uncheck the second checkbox", async function () {
  await this.page.click("#checkboxes input:nth-of-type(2)");
});

Then("the second checkbox should be unchecked", async function () {
  const checked = await this.page.$eval(
    "#checkboxes input:nth-of-type(2)",
    (el) => el.checked
  );
  assert.strictEqual(checked, false, "Expected second checkbox to be unchecked");
});
