import { test,expect } from "@playwright/test";


test("trying goto options",async({page})=>{

    await page.goto(
        "https://google.com",
        {
        waitUntil:"networkidle",// other waitUntil options - load, commit, domcontentloaded
        timeout:20000
    }); //will wait until network idle
})