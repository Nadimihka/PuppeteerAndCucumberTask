const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;
const { Given, When, Then, Before, After, setDefaultTimeout } = require("cucumber");
const { putText, getText, clickElement } = require("../../lib/commands.js");

setDefaultTimeout(50000);

Before(async function () {
  const browser = await puppeteer.launch({ headless: false, slowMo: 100 });
  const page = await browser.newPage();
  this.browser = browser;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});

Given("user is on {string} page", async function (string) {
  return await this.page.goto(`https://qamid.tmweb.ru${string}`, {
    setTimeout: 20000,
  });
});

When("I do nothing", async function () {
        return;   
});

Then('user sees {string}', async function (string) {
   const expected =  await string;
   const actual =  await getText(this.page,".page-header__title");
   expect(actual).contain(expected)
});

When('user choose day and film and place', async function () {
  await clickElement(this.page,"body > nav > a:nth-child(4)");
  await clickElement(this.page,".movie-seances__time[href='#'][data-seance-id='217']");
  await clickElement(this.page,"div:nth-child(6) span:nth-child(2)");
  await clickElement(this.page,".acceptin-button");
});  

Then('user sees his place {string}', async function (string) {
   const expected =  await string;
   const actual = await getText(this.page,".ticket__details.ticket__chairs");
   expect(actual).contain(expected)
});

When('user chose day and film and wants to choose place which has been already booked', async function () {
  await clickElement(this.page,"body > nav > a:nth-child(4)");
  await clickElement(this.page,".movie-seances__time[href='#'][data-seance-id='217']");
  await clickElement(this.page,".buying-scheme__chair.buying-scheme__chair_standart.buying-scheme__chair_taken");
});  

Then("user sees that this place couldn't be booked", async function () {
  const actual = await this.page.$eval('button', (button) => {
    return button.disabled;
  });
   expect(actual).to.be.true
})