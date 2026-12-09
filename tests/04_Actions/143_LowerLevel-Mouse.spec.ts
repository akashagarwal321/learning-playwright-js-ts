import { test,expect } from "@playwright/test";

test("testing page.mouse",async({page})=>{


    //doing drag drop using raw operations

    await page.goto('https://testdojo.dev/elements/interactions');

    const source = page.locator("#interact-drag-item")



    await page.pause();




    

})