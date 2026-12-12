import {test,expect} from "@playwright/test";

test.use({launchOptions:{slowMo:1000}})

test("Click interactions", async ({page}) => {
    await page.goto("https://www.saucedemo.com");

    const username = page.getByRole("textbox",{name:"Username"});
    const password = page.getByRole("textbox",{name:"Password"});

    const btnLogin = page.getByRole("button",{name:"Login"});

    await username.fill("standard_user");
    await password.fill("secret_sauce");



    //click()
    //await btnLogin.click();

    await btnLogin.click({position:{x:30, y:30}}); //click on a position

    await page.waitForURL(/inventory.html/);

    await expect(page.getByText("Products", {exact:true})).toBeVisible();

    //test website

    await page.goto("https://testdojo.dev/elements/interactions");
    const practiceblocks = page.locator(".practice-block");

    //dbclick

    const dblclickcontrolblock = (practiceblocks.filter({hasText:"Double Click"})).locator(".practice-block__control")

    await dblclickcontrolblock.getByRole("button").dblclick();

    await expect(page.locator("#interact-dblclick-status")).toHaveText(/Double-click detected/);

    //right click

    const rightclickblock = (practiceblocks.filter({hasText:"Right Click"})).locator(".practice-block__control")

    

    await rightclickblock.locator(".context-target").click({button:"right"})

  
    await expect(page.locator("#interact-rightclick-status")).toHaveText(/right-clicked/i);

    await page.locator(".context-menu__item").filter({hasText:"Inspect"}).click()

    await expect(page.locator("#interact-rightclick-status")).toHaveText(/selected: inspect/i);

    //hover()

    const hoverControlblock = practiceblocks.filter({hasText:"Hover Reveal"}).locator(".practice-block__control")
    
    await hoverControlblock.locator(".hover-target").hover()

    

    await expect(page.locator("#interact-hover-status")).toHaveText(/Hovered: Yes/)



    //click and hold
    const btnPressAndHold = page.locator("#interact-hold-btn");

    btnPressAndHold.click({delay:2000});

    await expect(page.locator('#interact-hold-status')).toHaveText(/Completed/);

    //drag and drop

    const divDragme = page.locator("#interact-drag-item");
    const divDropZone = page.locator("#interact-drop-zone");

    //await page.dragAndDrop("#interact-drag-item","#interact-drop-zone"); --one way using page

    await divDragme.dragTo(divDropZone);

    await expect(divDropZone).toHaveText(/Dropped successfully$/);

})


test("force clicks", async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/entry_ad?utm_source=chatgpt.com");

    const link = page.getByRole("link",{name:"Sauce Labs"})

    console.log(await link.count());

    await page.locator("//p[text()='Close']").click()

    console.log(await link.count());

    await page.locator("#restart-ad").click()


    await page.locator("//p[text()='Close']").waitFor({state:"visible"});

    console.log(await link.count());

    

    //await link.click({force:true,timeout:5000});


   // await page.waitForTimeout(2_000)
    //await page.pause();
})