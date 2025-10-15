import {test,expect} from "@playwright/test"
test("login page",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.fill('[id="user-name"]',"standard_user")
    await page.fill('[id="password"]',"secret_sauce")
    await page.click('[id="login-button"]')
})
test.only("Sauce Labs Backpack",async({page})=>{
    await page.goto("https://www.saucedemo.com/inventory.html")
    await page.fill('[id="user-name"]',"standard_user")
    await page.fill('[id="password"]',"secret_sauce")
    await page.click('[id="login-button"]')
    const product=await page.locator('//div[text()="Sauce Labs Backpack"]').innerText()
    //const name=await product.innerText()
    console.log("product name:",product);
    const prize=await page.locator('(//div[@class="inventory_item_price"])[1]').innerText()
    console.log("product prize:",prize);
    await page.click('//button[text()="Add to cart"]')
    await page.click('[class="shopping_cart_link"]')
    //checkout page
    await page.click('[id="checkout"]')
    //checkout your information
    await page.fill('[id="first-name"]',"karthick")
    await page.fill('[id="last-name"]',"raja")
    await page.fill('[id="postal-code"]',"600054")
    await page.click('[id="continue"]')
    
    })


