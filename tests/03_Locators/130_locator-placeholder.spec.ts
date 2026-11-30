import {test,expect} from "@playwright/test";

test("test - placeholder", async ({page})=>{
    await page.setContent(`
        
        <form>
            <input type="text" placeholder="Enter Email Address">
            <input type="text" placeholder="Enter Password">
            <input type="text" placeholder="Search Products">

        </form>
        
        `)


    const email = page.getByPlaceholder("email address");
    const password = page.getByPlaceholder(/Password/i);
    const search = page.getByPlaceholder("Search Products",{exact:true});

    await email.fill("qa@test.com");
    await password.fill("Test12345");
    await search.fill("Laptop");

    await expect(email).toHaveValue("qa@test.com");
    await expect(password).toHaveValue("Test12345");
    await expect(search).toHaveValue("Laptop");

    //await page.pause();
    
})