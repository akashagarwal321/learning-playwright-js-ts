import {test,expect} from "@playwright/test";

test.use({launchOptions:{slowMo:1000}});


test("Mananging and switching between multiple tabs",async({page,context})=>{

    await page.goto("https://the-internet.herokuapp.com/windows");

    const popupPromise = context.waitForEvent('page');

    await page.getByRole("link",{name:'Click Here'}).click();

    const popup = await popupPromise;
    

    //Get all open pages
    const allPages = context.pages();

    console.log("Total Pages:",allPages.length);

    //Identiryf the new window popup using URL
    const newWindowPage = allPages.find((p)=>p.url().includes("/windows/new"));

    if(!newWindowPage){
        throw new Error('New Window not found');
    }

    await expect(newWindowPage.getByRole("heading")).toHaveText("New Window");

    //Original Page is still accessible

    await expect(page).toHaveURL(/windows$/);

    //to bring any page to front
    await page.bringToFront();  // mandatory for anything

    await page.waitForTimeout(2000);

    //close popup
    await newWindowPage.close();

    console.log('Remaining pages:',context.pages().length);


})