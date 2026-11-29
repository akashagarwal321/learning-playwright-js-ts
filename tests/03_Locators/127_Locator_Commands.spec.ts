import { test,expect } from "@playwright/test";


test("trying goto options",async({page})=>{


   // await page.pause();
    await page.goto(
        "https://saucedemo.com",
        {
        waitUntil:"networkidle",// other waitUntil options - load, commit, domcontentloaded
        timeout:20000,
        referer:"https://www.google.com"
    }); //will wait until network idle

    //await page.pause();
})