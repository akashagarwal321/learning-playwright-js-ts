import {test,expect} from "@playwright/test";

test.use({launchOptions:{slowMo:1000}});


test("checkboxes",async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    const checkbox1 = page.getByRole("checkbox").first();
    const checkbox2 = page.getByRole("checkbox").nth(1);

    // await expect(checkbox1).toBeVisible();
    // await expect(checkbox2).toBeVisible();

    await expect(checkbox1).not.toBeChecked();
    await checkbox1.check();
    await expect(checkbox1).toBeChecked();

    expect(await checkbox2.isChecked()).toBe(true);
    await checkbox2.setChecked(false);
    expect(await checkbox2.isChecked()).toBe(false);


})



test("radio button", async ({page})=>{


    await page.goto("https://the-internet.herokuapp.com/radio_buttons");


    //selecting radio button

    const radioRed = page.getByRole("radio",{name:"Red"});
    const radioBlue = page.locator("#blue");
    const radioGreen = page.getByLabel("Green");

    await expect(radioBlue).toBeChecked();

    await radioRed.check();

    await expect(radioRed).toBeChecked();

    await radioGreen.click();

    await expect(radioGreen).toBeChecked();

    await radioBlue.setChecked(true);

    await expect(radioBlue).toBeChecked();
    

    //

    const radioFootball = page.locator("//input[@value='football']")
    const radioTennis = page.locator("//input[@value='tennis']");
    const radioHockey = page.locator("//input[@value='hockey']")

    await radioFootball.check();
    await radioTennis.check();
    await expect(radioHockey).toBeDisabled();


})