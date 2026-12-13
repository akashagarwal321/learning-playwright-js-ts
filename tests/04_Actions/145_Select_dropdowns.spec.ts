import {test, expect} from "@playwright/test";

test.use({launchOptions:{slowMo:1000}});

test.use({testIdAttribute:"data-test"})

test("select dropdowns",async({page})=>{

    await page.goto("https://saucedemo.com");
    
    await page.getByRole("textbox", {name:"username"}).fill("standard_user");
    await page.getByRole("textbox",{name:"password"}).pressSequentially("secret_sauce");

    await page.getByRole("button", {name:"login"}).click();

    const dropdown = page.getByTestId("product-sort-container");
    
    await expect(dropdown).toHaveValue("az");
    await expect(dropdown.locator('option:checked')).toHaveText("Name (A to Z)");
    await expect(dropdown.getByRole("option",{selected:true})).toHaveText("Name (A to Z)");

    await dropdown.selectOption("za");

    await dropdown.selectOption({label:"Price (low to high)"});

    await dropdown.selectOption({index:3});


    //await page.pause();
})


test("multiselect", async ({page})=>{

    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_select_multiple",{timeout:30000});

    const resultFrame = page.frameLocator("iframe#iframeResult");

    const dropdown = resultFrame.locator('#cars')

    await dropdown.selectOption(['volvo', 'audi']);

    //clear

    await dropdown.selectOption([]);

    await dropdown.selectOption([{label:"Volvo"}, {label:"Audi"}])

    await expect(dropdown.locator("option:checked")).toHaveText(["Volvo","Audi"])

    //await page.pause();
}) 
