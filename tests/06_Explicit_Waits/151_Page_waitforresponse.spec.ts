import {test, expect, APIResponse} from "@playwright/test";

test("waiting for response", async({page})=>{
    
    await page.goto("https://playwright-playground.com/network/api")

    const usersApiPromise = page.waitForResponse(response=>{return response.url().includes("users")});

    await page.getByRole('button', { name: 'GET Users' }).click();

    const response = await usersApiPromise;

    expect(response.status()).toBe(200);

   // await page.pause();

})