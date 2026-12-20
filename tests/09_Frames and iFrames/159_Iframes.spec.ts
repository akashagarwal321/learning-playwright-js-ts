import { test,expect } from "@playwright/test";

test("handling iframes - using framelocator", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/iframe");

    const editorFrame = page.frameLocator(".tox-edit-area__iframe");

    const editorBody = editorFrame.locator("body");
    await editorBody.fill("Akash Agarwal");

    await page.waitForTimeout(2000);

    await expect(editorBody).toHaveText("Akash Agarwal");


})

test("handling iframes - using frame", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/iframe");

    const editorFrame = page.frame({name:"mce_0_ifr"}); //direct iframe object

    const editorBody = editorFrame?.locator("body");
    await editorBody?.fill("Akash Agarwal");

    await page.waitForTimeout(2000);

    expect(await editorBody?.innerText()).toBe("Akash Agarwal");


})