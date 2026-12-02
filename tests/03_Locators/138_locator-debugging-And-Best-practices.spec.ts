import {test, expect, Locator} from "@playwright/test";

test("locator - debugging practice", async ({page})=>{

    await page.setContent(`<html>
      <body>
        <h1>Product Management</h1>

        <div class="product-card">
          <h2>Backpack</h2>
          <span class="price">$29.99</span>
          <button>Add to Cart</button>
        </div>

        <div class="product-card">
          <h2>Bike Light</h2>
          <span class="price">$9.99</span>
          <button>Add to Cart</button>
        </div>

        <div class="product-card">
          <h2>T-Shirt</h2>
          <span class="price">$15.99</span>
          <button>Add to Cart</button>
        </div>
      </body>
    </html>
  `);

  //await page.goto("")


  //1. Print the numebr of product cards
  const products = page.locator(".product-card");
  console.log("Products:",await products.count());

  //2. assert products count
  await expect(products).toHaveCount(3);

  //3. highlight the second product car
  await products.nth(1).highlight();

  //4. Extract all product names
  const productNames = await page.locator(".product-card h2")
  .evaluateAll(elements=>elements.map(element=>element.textContent?.trim()))

  console.log(productNames);

  //5. Extract all product prices
  const productPrices = await page.locator(".price").evaluateAll(elements=>elements.map(element=>element.textContent?.trim()));
  console.log(productPrices);

  const priceElements:Locator[] = await page.locator(".price").all();

  console.log(priceElements);
  let prices:string[]=[];

  
  for (const priceElement of priceElements){
    prices.push(await priceElement.innerText());
  }

  console.log(prices);

  //


})