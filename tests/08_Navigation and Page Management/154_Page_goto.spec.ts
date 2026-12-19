import {test,expect} from "@playwright/test";

test("navigation page.goto",async ({page})=>{

    await page.goto("https://saucedemo.com",{waitUntil:"domcontentloaded"});
    //
    // waitUntil:"load" -- default ... and we have commit and networkidle

    const response = await page.goto("https://the-internet.herokuapp.com/",
        {waitUntil:"domcontentloaded"})

    console.log(response?.status());

    await expect(page).toHaveTitle('The Internet');

    await page.getByRole('link', { name: 'Form Authentication' }).click();

    await expect(page).toHaveURL(/login/);

})