import {test,expect} from "@playwright/test";

test("locator - getbytext",async ({page})=>{

    await page.setContent(`<html>
      <body>
        <h1>Order Management</h1>

        <p>Order placed successfully</p>

        <p>Your order placed successfully
        and is being processed</p>

        <p>Payment failed</p>
      </body>
    </html>`);

    const heading = page.getByText("Order Management")
    await expect(heading).toBeVisible();

    const paymentMessage = page.getByText("payment failed");
    await expect(paymentMessage).toBeVisible();

    const orderPlacedHeading = page.getByText(/^order placed successfully$/i);
    await expect(orderPlacedHeading).toBeVisible();

    const orderPlacedMessage = page.getByText("your order placed successfully");
    await expect(orderPlacedMessage).toBeVisible();


})


test("locator - getbytext 2",async({page})=>{
    await page.setContent(`
        <h1>Employee Portal</h1>
        <p>Employee registered successfully</p>
        <p>Registration failed</p>
        <p>Your request is pending approval</p>
        `);

    //await page.pause();

    const heading = page.getByText("Employee Portal",{exact:true});
    await expect(heading).toBeVisible();

    const successMessage = page.getByText(/registered/);
    await expect(successMessage).toHaveText("Employee registered successfully");

    const pendingMessage = page.getByText(/your request/i);
    await expect(pendingMessage).toHaveText("Your request is pending approval");

    const registrationFailedMessage = page.getByText(/^registration failed$/i);
    await expect(registrationFailedMessage).toHaveText(/Registration/);


})