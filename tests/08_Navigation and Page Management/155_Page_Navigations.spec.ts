import {test,expect} from "@playwright/test";

test("page.refresh, goback and goforward",async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/");

    await expect(page).toHaveTitle('The Internet');

    //

    await page.getByRole("link",{name:"Form Authentication"}).click();

    await expect(page).toHaveURL(/login/);

    await page.reload({waitUntil:"networkidle"});

    await expect(page).toHaveURL(/login/);

    await page.goBack({waitUntil:"load"});

    await expect(page).not.toHaveURL(/login/);


    await page.goForward({waitUntil:"domcontentloaded"});
    await expect(page).toHaveURL(/login/);


    //all three.. page.goBack, page.reload and page.goForward -- have {waitUntil option available}
    //await page.pause();

    

})