const { clickElement, putText, getText } = require("./lib/commands.js");

let page;

beforeEach(async () => {
  page = await browser.newPage();
  await page.setDefaultNavigationTimeout(0);
  await page.goto("https://qamid.tmweb.ru/client");

});

afterEach(() => {
  page.close();
});

describe("Выбор билетов", () => {
  beforeEach(async () => {
    await clickElement(page,"body > nav > a:nth-child(4)");
    await clickElement(page,".movie-seances__time[href='#'][data-seance-id='217']");
});

test("Выбор свободного места - happy path", async () => {
    await clickElement(page,"div:nth-child(6) span:nth-child(2)");
    await clickElement(page,".acceptin-button");
    const actual = await getText(page,".ticket__details.ticket__chairs");
    //console.log(actual);
    expect(actual).toContain("6/2");
});

  test ("Место занято - sad path", async () => {
  await clickElement(page,".buying-scheme__chair.buying-scheme__chair_standart.buying-scheme__chair_taken");
  // await clickElement(page,"div:nth-child(6) span:nth-child(3)");
  // await clickElement(page,".acceptin-button");
    const actual = await page.$eval('button', (button) => {
    return button.disabled;
    });
   // console.log(actual);
  expect(actual).toBeTrue;
  });
});

test("first link with site", async () => {
   const expected = "Идёмвкино";
   const actual =  await getText(page,".page-header__title");
   expect(actual).toContain(expected);
});