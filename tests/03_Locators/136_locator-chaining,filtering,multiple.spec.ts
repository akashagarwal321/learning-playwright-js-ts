import{test,expect} from "@playwright/test";

test("locator - chaining, filtering and multiple",async ({page})=>{

    await page.setContent(`
        <div class="product-card">
            <h2>Sauce Labs Backpack</h2>
            <p>$29.99</p>
            <button>Add to Cart</button>
        </div>

        <div class="product-card">
            <h2>Sauce Labs Bike Light</h2>
            <p>$9.99</p>
            <button>Add to Cart</button>
        </div>

        <div class="product-card">
            <h2>Sauce Labs Bike Light2</h2>
            <p>$9.99</p>
            <button>Add to Cart</button>
        </div>

        <div class="product-card">
            <h2>Sauce Labs Bike Light3</h2>
            <p>$9.99</p>
            <button>Add to Cart</button>
        </div>

        `);
    //filtering

    const productCard = page.locator(".product-card").filter({hasText:/Backpack/});

    //or

    const backpackCard = page.locator(".product-card").filter({
        has:page.getByRole("heading", {
            name:"Sauce Labs Backpack"
        })
    })

    //chaining
    const addToCartBtn = backpackCard.getByRole("button",{name:"Add to Cart"});


    //multiple
    //suppose - multiple addtocart buttons
    const buttons = page.getByRole('button', {
    name: 'Add to Cart'
    });

    //first
    await buttons.first().click();

    //last
    await buttons.last().click();

    //nth
    await buttons.nth(2).click();





})

test("Practice - locators chaining", async({page})=>{

    await page.setContent(`
        <html>
      <body>
        <h1>Shopping Store</h1>

        <div class="product-card">
          <h2>Sauce Labs Backpack</h2>
          <p class="price">$29.99</p>
          <button>Add to Cart</button>
        </div>

        <div class="product-card">
          <h2>Sauce Labs Bike Light</h2>
          <p class="price">$9.99</p>
          <button>Add to Cart</button>
        </div>

        <div class="product-card">
          <h2>Sauce Labs Bolt T-Shirt</h2>
          <p class="price">$15.99</p>
          <button>Add to Cart</button>
        </div>
      </body>
    </html>

        `);

    //locate all product cards
    const productCards = page.locator(".product-card");

    await expect(productCards).toHaveCount(3);

    //Filter by product name

    const backpackProductCard = productCards.filter({
        hasText:/Backpack/
    })

    await expect(backpackProductCard).toHaveCount(1);

    //locate button inside
    const addbtnBackpack = backpackProductCard.getByRole("button");
    await addbtnBackpack.click();


     // Step 4: Filter using a child heading
  const bikeLight = productCards.filter({
    has: page.getByRole('heading', {
      name: 'Sauce Labs Bike Light'
    })
  });

  await expect(bikeLight).toHaveCount(1);

  // Step 5: Locate all Add to Cart buttons
  const allAddButtons = page.getByRole('button', {
    name: 'Add to Cart'
  });

  await expect(allAddButtons).toHaveCount(3);

  // Step 6: Verify the first and last buttons
  await expect(allAddButtons.first()).toBeVisible();
  await expect(allAddButtons.last()).toBeVisible();

  // Step 7: Verify the second product's button
  await expect(allAddButtons.nth(1)).toBeVisible();

})