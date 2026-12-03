import { test,expect } from "@playwright/test";


test.use({launchOptions:{slowMo:1000}});
    
test("text input",async ({page})=>{

    await page.goto("https://www.saucedemo.com");

    //fill

    await page.getByRole("textbox",{name:"Username"}).fill("Akash");
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
    await expect(page.getByRole("textbox",{name:"Password"})).toHaveValue("secret_sauce");

    await page.getByRole("textbox",{name:"Username"}).fill("Abhishek"); //replaces.. not append

    await expect(page.getByRole("textbox",{name:"Username"})).toHaveValue("Abhishek");
    //clear

    await page.getByRole("textbox",{name:"Username"}).clear();
    await expect(page.getByRole("textbox",{name:"Username"})).toHaveValue("");

    //pressSequentially
    await page.getByRole("textbox",{name:"Username"}).pressSequentially("Akash",
        {delay:200});

    await page.getByRole("textbox",{name:"Username"}).type("Abhishek",{delay:300}); // deprecated now

    await page.getByRole("textbox",{name:"Username"}).press("Control+A")

    await page.getByRole("textbox",{name:"Username"}).fill("standard_user");

    await page.getByRole("textbox",{name:"Username"}).press("Tab");
    await page.getByRole("textbox",{name:"Password"}).press("Tab");

    await page.getByRole("button",{name:"Login"}).press("Enter");

})