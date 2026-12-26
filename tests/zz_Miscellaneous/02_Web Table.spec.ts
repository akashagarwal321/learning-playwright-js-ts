import {test,expect} from "@playwright/test";

test("handling web table try",async ({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    const table = page.getByRole("table",{name:"Employee Management System table"});

    const datarows = table.locator("tbody tr");

    await datarows.filter({hasText:"Aarav.Sharma"}).getByRole("checkbox").check();

    console.log(await datarows.filter({hasText:"Aarav.Sharma"}).getByRole("cell").last().innerText());

    await datarows.filter({hasText:"Aarav.Sharma"}).getByRole("cell").last().scrollIntoViewIfNeeded();

    await expect(page.locator("#selected-output"),"Validation on selected items").toContainText("Aarav.Sharma");

    await datarows.filter({has:page.locator("td.username").filter({hasText:"Sana.Qureshi"})}).getByRole("checkbox").check();
    await expect(page.locator("#selected-output"),"Validation on selected items").toContainText("Sana.Qureshi");


    //Navigate using column names and numbers

    const headers = await page.locator("//th").allInnerTexts();

    console.log(headers);

    const colMap:Map<string,number> = new Map(headers.map((h,i)=>[h.trim(),i]));

    console.log(colMap);

    await datarows.filter({hasText:"Rohan.Mehta"}).locator("td").nth(colMap.get("SELECT")!).getByRole("checkbox").check();

    await page.pause();
})