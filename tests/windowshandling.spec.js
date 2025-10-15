const{test,expect}=require("@playwright/test")//common js
const { TIMEOUT } = require("dns")
test("windows handling",async({page,context})=>{
    await page.goto("https://the-internet.herokuapp.com/windows")
    const[newpage]=await Promise.all([
        context.waitForEvent("page"),
        await page.click('//a[text()="Click Here"]') 
    ])
    await expect(newpage).toHaveURL("https://the-internet.herokuapp.com/windows/new")
})
const[thirdpage]=await Promise.all([
        context.waitForEvent("page"),
        await newpage.click('//a[text()="Click Here"]')])
//task 8/9/25
//flipkart
test("iphone search on flipkart",async({page,context})=>{
    await page.goto("https://www.flipkart.com/")
    //search for iphone
    const searchbox=await page.locator('//input[@placeholder="Search for Products, Brands and More"]')
    await searchbox.fill("iphone 15")
    await page.click('//button[@type="submit"]')

    //visible page iphone
    const firstpage=await page.locator('//span[text()="Apple iPhone 15 (Black, 128 GB)"]')
    await expect(firstpage).toBeVisible()

    //newtab handle
    const[newpage]=await Promise.all([
      context.waitForEvent("page"),
      firstpage.click() 
    ])
    //wait until newtab fully loaded
    await newpage.waitForLoadState()
    //extract product name and price
    const name1 = await page.locator('//span[text()="Apple iPhone 15 (Black, 128 GB)"]')
    const price = await page.locator('//div[@class="yRaY8j A6+E6v"]')
    
    const productname = await name1.innerText()
    const productprice = await price.innerText()

    console.log("product name:",productname);
    console.log("product price:",productprice);

    //assertion text
    expect(productname).toContain("iphone")
    expect(productprice).toContain("₹")
  })
 import { test, expect } from "@playwright/test";

test("iPhone validate", async ({ page }) => {
  await page.goto("https://www.flipkart.com/");

  // Search for iPhone
  const searchBox = page.locator('//input[@class="Pke_EE"]');
  await searchBox.fill("iphone 15");
  await page.locator('//button[@type="submit"]').click();

  // Wait for results
  const firstResult = page.locator('(//div[@class="KzDlHZ"])[1]');
  await expect(firstResult).toBeVisible({ timeout: 15000 });

  // Click and capture the new tab
  const [newPage] = await Promise.all([
    page.waitForEvent("popup"),
    firstResult.click()
  ]);

  // Wait until the new tab is fully loaded
  await newPage.waitForLoadState();

  // Extract product name & price
    const firstNameLocator = page.locator('(//div[@class="KzDlHZ"])[1]');
    const firstPriceLocator = page.locator('(//div[@class="Nx9bqj _4b5DiR"])[1]');

 const productName = await firstNameLocator.innerText();
const productPrice = await firstPriceLocator.innerText();

console.log("First Product:", productName);
console.log("Price:", productPrice);

// now assertions work
expect(productName).toContain("iPhone");
expect(productPrice).toContain("₹");
})