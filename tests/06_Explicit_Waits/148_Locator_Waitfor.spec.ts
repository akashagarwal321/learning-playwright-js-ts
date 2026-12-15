import {test, expect} from "@playwright/test";

test("locators wait for", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");

    await page.getByRole('button', { name: 'Start' }).click();

    const message = page.locator("#finish h4");
    
    await message.waitFor({state:"visible"});

    expect(await message.textContent()).toBe("Hello World!")    


   // await page.pause();
})