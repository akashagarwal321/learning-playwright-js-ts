import {test,expect} from "@playwright/test";


test.use({testIdAttribute:"data-test"})
test("assertions",async ({page})=>{

    await page.goto("https://www.saucedemo.com");

    await page.getByTestId("username").fill("standard_user");
    await page.getByTestId("password").fill("secret_sauce");

    await page.getByRole("button",{name:"Login"}).click();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(page).toHaveTitle("Swag Labs");

    await expect(page.getByText("Products")).toBeVisible();

    await expect(page.locator(".inventory_item")).toHaveCount(6);

    await expect(page.locator('.inventory_item').first()).toContainText("Sauce Labs Backpack")



    const buttons = page.getByRole("button",{name:"Add to cart"}).all();

    for (const button of await buttons){
        await expect(button).toBeEnabled();

    }

})