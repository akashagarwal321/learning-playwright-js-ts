import {test,expect} from "@playwright/test";


test("Locator - getby role", async ({page})=>{


    await page.goto("https://saucedemo.com");

    await page.getByRole("textbox",{name:"User"}).fill("standard_user");
    await page.getByRole("textbox",{name:"Password",exact:true}).fill("secret_sauce");
    await page.getByRole("button",{name:"Login"}).click();

    //await page.pause();

    const pageTitle = await page.locator('[data-test="title"]').innerText();

    expect(pageTitle).toEqual("Products");

})