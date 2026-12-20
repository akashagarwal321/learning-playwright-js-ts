import { test,expect } from "@playwright/test";

test("handling new pages in same context",async ({page,context})=>{

    await page.goto("https://the-internet.herokuapp.com/");

    await expect(page).toHaveTitle('The Internet');

    const secondPage = await context.newPage();

    await secondPage.goto("https://playwright.dev/");

    await expect(secondPage).toHaveTitle(/Playwright/);

    await expect(page).toHaveTitle('The Internet');

    await secondPage.close();
})

test("hanlding all opened pages in a context",async({page,context})=>{
    
    //opening 1st page
    await page.goto("https://the-internet.herokuapp.com/");
    
    //opening second page
    const secondPage = await context.newPage();
    await secondPage.goto("https://playwright.dev/");

    //opening 3rd page
    await (await context.newPage()).goto("https://www.saucedemo.com/");


    const pages = context.pages();

    for (const p of pages){
        console.log(await p.title());
    }

    await pages[0].close();

    console.log(await pages[1].title());
    console.log(await pages[2].title());

    await pages[1].waitForTimeout(2000);

})