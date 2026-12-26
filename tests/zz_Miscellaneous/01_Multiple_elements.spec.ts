import {test,expect} from "@playwright/test";

test("Handling Multiple Elements",async ({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    //Getting all innertexts
    const navLinkTexts = await page.locator(".list-group-item").allInnerTexts();

    console.log(navLinkTexts)
    console.log(navLinkTexts.length);

    for(const navLinkText of navLinkTexts){

        if(navLinkText === "Forgotten Password"){
            
            await page.getByText(navLinkText).and(page.locator(".list-group-item")).first().click();
        }
    }

    await expect(page).toHaveURL(/forgotten-password/);

    //another way
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");


    //using all

    const navLinks = await page.locator(".list-group-item").all();

    for (const navLink of navLinks){
        console.log(await navLink.innerText());

        if(await navLink.textContent() === "Forgotten Password"){
            await navLink.click();
        }
    }
    
    await expect(page).toHaveURL(/forgotten-password/);

  //  await page.pause();


    //another way
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    await page.locator(".list-group-item").filter({hasText:/forgotten password/i}).click();

    await expect(page).toHaveURL(/forgotten-password/);


    //handling footer links

    await page.locator("#footer-links a").filter({hasText:"My Account"}).click()

    await expect(page).toHaveURL(/footer-my-account/);


})


