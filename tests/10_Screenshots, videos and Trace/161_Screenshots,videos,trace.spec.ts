import {test,expect} from "@playwright/test";

test.use({screenshot:"on",video:"on",trace:"on"});


test("taking screenshots", async ({page}) => {

    await page.goto("https://saucedemo.com");

    const username = page.getByRole("textbox",{name:"Username"});
    const password = page.getByRole("textbox",{name:"Password"});
    const login = page.getByRole("button",{name:"Login"});


    //take full page screenshot

    await page.screenshot({
        path:"./tests/10_Screenshots, videos and Trace/saucedemo_loginpage.jpeg",
        fullPage:true
    });

    await page.screenshot({
        path:"./tests/10_Screenshots, videos and Trace/saucedemo_loginpage_masked.jpeg",
        fullPage:true,
        mask:[
            username,password
        ],
        maskColor:"#FAEBD7"
    });


    await username.fill("standard_user");
    await password.fill("secret_sauce");

    await login.click();


    //await page.pause();

})