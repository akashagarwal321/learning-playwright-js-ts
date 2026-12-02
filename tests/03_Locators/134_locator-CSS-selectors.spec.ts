import {test,expect} from "@playwright/test";

test("locators - CSS", async ({page})=>{

    await page.setContent(`
        <button>Login</button>
        <input id="username">
        <button class="login-btn">Login</button>

        <button class="primary-btn active rounded">
        Submit
        </button>   

        <input type="email" name="email">

        <div class="login-container">
        <button id="login" class="primary-btn">Login</button>
        </div>

        `)

    //CSS selectors

    page.locator("button"); //by tag
    page.locator("#username"); //by id
    page.locator(".login-btn"); //by class
    page.locator(".primary-btn"); //by class - using 1 class from multiple classes

    page.locator(".primary-btn.active.rounded") //by class- using multiple classes

    //by attribute
    page.locator("input[name=email]") 
    page.locator("[name=email]")
    page.locator("[type=email]") 

    //combination

    page.locator("div.login-container button") //finding button inside div with class login-container
    page.locator("div.login-container #login") //finding element with id login inside div with class login-container



})