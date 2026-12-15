import {test,expect} from "@playwright/test";

test("trying page.wait for URL", async({page})=>{

    await page.goto("https://saucedemo.com");

    await page.locator('[data-test="username"]').fill("standard_user");
    
    await page.locator('[data-test="password"]').fill("secret_sauce");

    const inventoryUrlPromise = page.waitForURL(/inventory.html/);

    await page.getByRole("button",{name:"Login"}).click();

    await inventoryUrlPromise;

    //await page.pause();
})