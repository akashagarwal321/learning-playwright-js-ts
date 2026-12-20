import {test,expect} from "@playwright/test";

test("handling frames dynamically", async({page})=>{
    
    await page.goto("https://the-internet.herokuapp.com/iframe");

    const frames = page.frames();

    console.log(frames.length);

    for (const frame of frames){
        console.log("------------------")
        console.log("Name:",frame.name());
        console.log("Url:",frame.url());
        console.log("children frames:",frame.childFrames().length)
        console.log("parent frame:",frame.parentFrame()?.url());
    }
})