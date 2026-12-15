import { test,expect } from "@playwright/test";


test("page waitfor load state",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/large",{waitUntil:"domcontentloaded"});

    //console.log(await page.locator("h3").textContent());


   // await page.pause();


})