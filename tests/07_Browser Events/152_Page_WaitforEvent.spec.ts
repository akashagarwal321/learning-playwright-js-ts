import { test,expect, Dialog } from "@playwright/test";


test.use({launchOptions:{slowMo:1_000}})


test("testing wait for event - popup handling",async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/windows");




    await page.getByRole('link', { name: 'Click Here' }).click();

    const newpagePromise = page.waitForEvent("popup");

    const newPage = await newpagePromise;

    await expect(newPage).toHaveURL(/windows\/new/);
    await expect(newPage.getByRole("heading",{name:"New Window"})).toBeVisible();

   // await page.pause();

})


test("wait for event - download", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/download");

    const downloadPromise = page.waitForEvent("download");

    await page.getByRole("link",{name:"Images.txt"}).click();

    const download = await downloadPromise;

    console.log(download.suggestedFilename());
    console.log(await download.path());

    expect(await download.failure()).toBeNull();

    await download.saveAs("./tests/07_Browser Events/test.txt");

   // await page.pause();

})


test("File upload - setinputfiles",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.locator("#file-upload").setInputFiles("./tests/07_Browser Events/test.txt");

    await page.locator("#file-submit").click();
    
    await expect(page.locator("#uploaded-files")).toHaveText(/test.txt/);

})



test("File upload - fileChooser",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload");

    const uploadPromise = page.waitForEvent("filechooser");

    await page.locator("#file-upload").click();

    (await uploadPromise).setFiles("./tests/07_Browser Events/test.txt");

    await page.locator("#file-submit").click();
    
    await expect(page.locator("#uploaded-files")).toHaveText(/test.txt/);

})

test("testing for dialogs - alert",async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");


    //alert

    //first way.. using waitforEvent - but remember - dialogs and click needs to be synced
    //as dialog appears before click is finised.. so we need to first handle the dialog before click finishes


    // const alertPromise = page.waitForEvent("dialog");

    // const clickPromise = page.getByRole("button", {name:"Click for JS Alert"}).click();

    // const alert = await alertPromise;

    // await alert.accept();

    // await clickPromise;

    // await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");



    //recommended way - using page.on or page.once
    page.once("dialog",async (dialog)=>{
        console.log(dialog.message());
        await dialog.accept();
    })

    await page.getByRole("button",{name:"Click for JS Alert"}).click();

    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");


    //another way - using page.on
    await page.reload();

    const dialogHandler = async (dialog:Dialog)=>{

        await dialog.accept(); 

    }
    page.on("dialog",dialogHandler)

    await page.getByRole("button",{name:"Click for JS Alert"}).click();

    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");


    //just reloading page and clickin again.. no handling again.. same old page.on will handle
    await page.reload();


    await page.getByRole("button",{name:"Click for JS Alert"}).click();

    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");


    //again it will auto handled as page.on is there.. until removed
    await page.reload();


    await page.getByRole("button",{name:"Click for JS Alert"}).click();

    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");

    //removing page.on 
    //page.off("dialog",dialogHandler); // remove expected listener

    //or
    page.removeAllListeners("dialog");   //removes all listerners

    //or
    //page.removeListener("dialog",dialogHandler); // remove listener


    //Now
    await page.reload();


    await page.getByRole("button",{name:"Click for JS Alert"}).click();
    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");


})



test("handling dialogs - confirmation",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    const confirmationPopupButton = page.getByRole("button",{name:"Click for JS Confirm"});
    const result = page.locator("#result");

    //handle ok button
    //inline handler
    page.once("dialog",async (dialog)=>{
        dialog.accept();
    })

    await confirmationPopupButton.click();
    await expect(result).toHaveText("You clicked: Ok");

    //handle cancel button
    //creating named handler this time
    const cancelHandler = async (dialog:Dialog) =>{
        dialog.dismiss();
    }

    page.once("dialog",cancelHandler);

    await confirmationPopupButton.click();
    await expect(result).toHaveText("You clicked: Cancel")


})

test("handling prompts", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    const promptPopupButton = page.getByRole("button",{name:"Click for JS Prompt"});
    const result = page.locator("#result");


    page.once("dialog", async (dialog)=>{
        console.log(dialog.message());
        await dialog.accept("Akash Agarwal");
    })

    await promptPopupButton.click();

    await expect(result).toHaveText("You entered: Akash Agarwal")


    //cancel case

    page.once("dialog", async (dialog)=>{
        console.log(dialog.message());
        await dialog.dismiss();
    })

    await promptPopupButton.click();

    await expect(result).toHaveText("You entered: null")

})




