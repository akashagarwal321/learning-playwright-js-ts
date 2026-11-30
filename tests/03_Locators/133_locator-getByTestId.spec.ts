import {expect, test} from "@playwright/test";

test("locator - getbytestid", async({page})=>{
    await page.setContent(`
        <html>
      <body>
        <h1>Employee Portal</h1>

        <button data-testid="login-button">
          Login
        </button>

        <button data-testid="save-profile-button">
          Save Profile
        </button>

        <div data-testid="success-message">
          Profile saved successfully
        </div>
      </body>
    </html>`)

    const loginButton = page.getByTestId("login-button");
    await expect(loginButton).toBeVisible();

    const saveButton = page.getByTestId(/save-profile/);
    await expect(saveButton).toBeVisible();

    const profileMessage = page.getByTestId(/SUCCESS/i);
    await expect(profileMessage).toBeVisible();
})