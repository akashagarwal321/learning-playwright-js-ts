import {test,expect} from "@playwright/test";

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






    await page.pause();

})