import { test,expect } from "@playwright/test";

test.use({launchOptions:{slowMo:1000}});

test("custom dropdowns",async ({page})=>{

    await page.goto("https://testdojo.dev/elements/basic");

    const dropdownMain = page.locator("#bug-dropdown-trigger");
    const dropdownOptions = page.locator(".bug-dropdown__menu");

    //Open Dropdown
    await dropdownMain.click();

    //Select required Option
    await dropdownOptions.getByRole("listitem").filter({hasText:"Green"}).click()

    //
    await dropdownMain.click();

    await dropdownOptions.getByRole("listitem").
                                    filter({has:page.locator("span")}).
                                    filter({hasText:"Blue"}).click();

    
    await page.getByRole("button",{name:"Blue"}).click()
    await dropdownOptions.getByRole("listitem").nth(0).click();

    await expect(dropdownMain).toContainText("red",{ignoreCase:true});

   // await page.pause();
})


test("custom dropdowns - autosuggest", async ({page})=>{

    await page.goto("https://testdojo.dev/elements/forms");

    const dropdownMain = page.getByPlaceholder("Search a country");
    const optionListitems = page.getByRole("listitem");

    await dropdownMain.fill("Ind");

    await optionListitems.filter({hasText:"India"}).click();

    await expect(page.locator(".practice-status#form-autosuggest-status strong")).toHaveText("India");

    //await page.pause();

})


test("Multiselect dropdown", async ({page}) => {

    await page.goto("https://demoqa.com/select-menu");

    const dropdownMain = page.locator("//b[text()='Multiselect drop down']/parent::*/following-sibling::*/div[contains(@class,'control')]");
    const dropdownListbox = page.locator("//b[text()='Multiselect drop down']/parent::*/following-sibling::*/div[contains(@class,'menu')]");


    //clicking options

    await dropdownMain.click();
   
    await dropdownListbox.getByText("Green").click();
    await dropdownListbox.getByText("Red").click();
    await dropdownListbox.getByText("Blue").click();


    await dropdownMain.click();


    await dropdownMain.getByRole("button",{name:/remove green/i}).click();
    await dropdownMain.getByRole("button",{name:/Blue/}).click();
    await dropdownMain.getByRole("button",{name:"red"}).click();

    //await page.pause();
    
})