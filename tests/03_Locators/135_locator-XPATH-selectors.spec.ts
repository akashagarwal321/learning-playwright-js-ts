import {test,expect} from "@playwright/test";

test("locators - XPATH", async ({page})=>{

    await page.setContent(`
        <input id="username">
        <button>Login</button>

        <input type="text" name="username" id="username">

        <div class="login-container">
            <button id="login">Login</button>
        </div>
        
        `);

    //by attribute
    page.locator("//input[@id='username']");

    //by text
    page.locator("//button[text()='Login')]");
    page.locator("//button[contains(text(),'Login')]");

    //combination
    page.locator("//input[@type='text' and @name='username']")

    //parent child
    page.locator("//div[@class='login-container']//button[@id='Login']")




})