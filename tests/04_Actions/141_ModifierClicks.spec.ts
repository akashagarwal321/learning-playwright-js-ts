import {test, expect} from "@playwright/test";

test("testing modifiers with clicks",async ({page,context})=>{

    await page.goto("https://google.com");

    const newTabPromise = context.waitForEvent("page");

    await page.getByRole("link",{name:"About",exact:true}).click({modifiers:["ControlOrMeta"]});

    const newPage = await newTabPromise;

    await newPage.waitForLoadState();

    await expect(newPage).toHaveURL(/about\.google/);

    
    
    await page.pause();
})

