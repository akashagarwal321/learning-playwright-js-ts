import { test,expect, Dialog } from "@playwright/test";


test.use({launchOptions:{slowMo:1_000}})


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

    await download.saveAs("./tests/07_Browser Events/test.txt");

   // await page.pause();

})


test("File upload - setinputfiles",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.locator("#file-upload").setInputFiles("./tests/07_Browser Events/test.txt");

    await page.locator("#file-submit").click();
    
    await expect(page.locator("#uploaded-files")).toHaveText(/test.txt/);

})



test("File upload - fileChooser",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload");

    const uploadPromise = page.waitForEvent("filechooser");

    await page.locator("#file-upload").click();

    (await uploadPromise).setFiles("./tests/07_Browser Events/test.txt");

    await page.locator("#file-submit").click();
    
    await expect(page.locator("#uploaded-files")).toHaveText(/test.txt/);

})
