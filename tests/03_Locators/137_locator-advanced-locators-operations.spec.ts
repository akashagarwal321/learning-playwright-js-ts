import {test,expect} from "@playwright/test";

test("locator - advanced", async ({page})=>{
    await page.setContent(`
        
        <button class="primary">Submit</button>
        <button class="secondary">Cancel</button>
        <button class="primary">Save</button>

        <p>Session expired</p>
        

        `);

    //.and() 
    // - element which is button and have class primary - using .and()
    const primaryButtons = page.getByRole("button").and(page.locator(".primary")); //this will match submit and save buttons both

    await expect(primaryButtons).toHaveCount(2);

    //.or()
    const dashboard = page.getByText('Dashboard');

    const sessionExpired = page.getByText('Session expired');

    const result = dashboard.or(sessionExpired);

    //note - use or when any one of both elements are available - else mutiple elements will be matched

    //hasNot and hasNotTest -- Opposite of has and hasText

    

})