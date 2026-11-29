import {test,expect} from "@playwright/test";


test("Locator - getby role", async ({page})=>{


    await page.goto("https://saucedemo.com");

    await page.getByRole("textbox",{name:"user"}).fill("standard_user");
    // //or
    // await page.getByRole("textbox",{name:/User/}).fill("standard_user");
    // //or
    // await page.getByRole("textbox",{name:/username/i}).fill("standard_user");
    // //or
    // await page.getByRole("textbox",{name:/^username$/i}).fill("standard_user");

    //or
    await page.getByRole("textbox",{name:"Password",exact:true}).fill("secret_sauce");// exact 
    await page.getByRole("button",{name:"Login"}).click();

    //await page.pause();

    const pageTitle = await page.locator('[data-test="title"]').innerText();

    expect(pageTitle).toEqual("Products");

})

test("get by role - another",async ({page})=>{
     await page.goto("https://www.saucedemo.com")

     const usernameTextbox = page.getByRole("textbox",{name:"Username"});
     await expect(usernameTextbox).toBeVisible();
     
     const passwordTextbox = page.getByRole("textbox",{name:"Password"})
     await expect(passwordTextbox).toBeVisible();
     
     const loginButton = page.getByRole("button",{name:"Login",exact:true});
     await expect(loginButton).toBeEnabled();

     await expect(loginButton).toHaveCount(1);
})


//1. exact - (note. without exact - partial match and case insensitive too)
    // page.getByRole('button', {
    //   name: 'Login',
    //   exact: true
    // });

    //     Locator	Matching behavior
    // { name: 'Login' }	Partial match by default
    // { name: 'Login', exact: true }	Exact name match
    // { name: 'login', exact: true }	Exact, case-sensitive match

// 2. Using regular expressions
        // Sometimes the button name isn't consistent.

        // For example:
        // - Submit
        // - Submit Order
        // - Submit Application
        // Instead of a string, you can use a regular expression.
        // page.getByRole('button', { name: /submit/i });


        // Let's break that down:
        // Syntax	Meaning
        // /submit/	Match text containing submit
        // /submit/i	Match regardless of case
        // /^submit$/i	Match submit only, regardless of case

        // The i flag makes the expression case-insensitive.

        // For example:
        // page.getByRole('button', { name: /^submit$/i });


        // This matches Submit or submit, but not Submit Order.

//3. Multiple Elements - first(), last(), nth(1)