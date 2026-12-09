import {test, expect} from "@playwright/test";

test("keyboard commands using page.keyboard",async ({page})=>{

    //doing control plus click using

    await page.goto("https://www.google.com");

    //pressing control button using page.keyboard

    await page.keyboard.down("ControlOrMeta");

    await page.getByRole("link",{name:"About",exact:true}).click();

    await page.keyboard.up("ControlOrMeta"); //key should be released

   // await page.keyboard.press("ControlOrMeta+A");//select all
   // await page.keyboard.type("Akash",{delay:500}); // types Akash like press sequentially with delay
// await page.keyboard.insertText("Asasda"); //just insert text as input

    //await page.pause();



})