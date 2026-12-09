import { test,expect } from "@playwright/test";

test("testing page.mouse",async({page})=>{


    //doing drag drop using raw operations

    await page.goto('https://testdojo.dev/elements/interactions');


    const source = page.locator("#interact-drag-item");
    const target = page.locator("#interact-drop-zone");

    const sourceBox = await source.boundingBox();
    const targetBox = await target.boundingBox();

    if (!sourceBox || !targetBox) {
        throw new Error('Drag source or target is not visible');
    }

    await page.mouse.move(sourceBox.x+sourceBox.width/2,sourceBox.y+sourceBox.height/2);

    await page.mouse.down();

    await page.mouse.move(targetBox.x+targetBox.width/2,targetBox.y+targetBox.height/2);

    await page.mouse.up();


    await expect(target).toHaveText(/Dropped Successfully/i);
   // await page.waitForTimeout(5000);

    //await page.pause();


})