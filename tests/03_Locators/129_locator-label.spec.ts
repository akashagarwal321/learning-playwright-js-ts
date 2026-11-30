import {test,expect} from "@playwright/test";


test("try get by label", async ({page})=>{
    await page.setContent(`
        <form>
      <label for="email">Email Address</label>
      <input id="email" type="email">

      <label for="password">Password</label>
      <input id="password" type="password">

      <button type="submit">Login</button>
    </form>`);


    const email = page.getByLabel("Email");
    const password = page.getByLabel("Password");
    

    await email.fill("test@example.com");
    await password.fill("Password123");

    //await page.pause();

    await expect(email).toHaveValue("test@example.com");
    await expect(password).toHaveValue("Password123");

})