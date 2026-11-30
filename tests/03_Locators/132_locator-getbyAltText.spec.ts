import { test, expect } from "@playwright/test";

test("locator - getbyalttext", async ({ page }) => {

    await page.setContent(`
        <img src="logo.png" alt="Company Logo">
        <img src="profile.jpg" alt="Employee Profile">
        <img src="product.jpg" alt="Running Shoes">
    `)

    const companyLogo = page.getByAltText("Company Logo",{exact:true});
    await expect(companyLogo).toBeVisible();

    const profileLogo = page.getByAltText(/Employee/);
    await expect(profileLogo).toBeVisible();

    const productLogo = page.getByAltText(/running shoes/i);
    await expect(productLogo).toBeVisible();


})