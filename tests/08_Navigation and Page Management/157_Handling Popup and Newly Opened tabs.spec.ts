import {test,expect} from "@playwright/test";

test("handle popup - using page.waitforEvent",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/windows");

    const popupPromise = page.waitForEvent("popup");

    await page.getByRole("link",{name:"Click Here"}).click();

    const popup = await popupPromise;

    await expect(popup.getByRole("heading")).toHaveText('New Window');

    console.log(await popup.title());
    console.log(popup.url());
    console.log(await popup.opener() === page);

})

test("Capture new page using context even",async({page,context})=>{

    await page.goto("https://the-internet.herokuapp.com/windows");

    const newPagePromise = context.waitForEvent("page");

    await page.getByRole("link",{name:"Click Here"}).click();

    const newPage = await newPagePromise;

    // const newPage = await context.newPage();
    // await newPage.goto("https://the-internet.herokuapp.com/windows/new");  // if we open new tab at context level, opener is false

    console.log('URL:',newPage.url());
    console.log('Title:',await newPage.title());

    const opener = await newPage.opener();

    console.log("Same opener:", opener === page);

    await expect(newPage.getByRole("heading")).toHaveText("New Window");

})