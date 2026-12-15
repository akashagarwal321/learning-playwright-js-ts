import { test,expect } from "@playwright/test";

test("testing wait for event - popup handling",async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/windows");



    await page.getByRole('link', { name: 'Click Here' }).click();

    const newpagePromise = page.waitForEvent("popup");

    const newPage = await newpagePromise;

    await expect(newPage).toHaveURL(/windows\/new/);
    await expect(newPage.getByRole("heading",{name:"New Window"})).toBeVisible();

   // await page.pause();

})


test("wait for event - download", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/download");

    const downloadPromise = page.waitForEvent("download");

    await page.getByRole("link",{name:"Images.txt"}).click();

    const download = await downloadPromise;

    console.log(download.suggestedFilename());
    console.log(await download.path());

    expect(await download.failure()).toBeNull();

    await download.saveAs("c:/temp/test.txt");

   // await page.pause();

})