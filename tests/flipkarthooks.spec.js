import { test, expect } from "@playwright/test"
let page;
let context;
test.beforeAll(async({browser})=>{
  context=await browser.newContext();
  page=await context.newPage();
  await page.goto("https://www.flipkart.com/")
})
test.afterAll(async()=>{
  await context.close()
});

test.beforeEach(async ()=>{
    
  await page.fill('[placeholder="Search for Products, Brands and More"]', "t-shirts")
  await page.click('[viewBox="0 0 24 24"]')
})
test.afterEach(async()=>{
  await page.screenshot({path:"downloads/screenshot/page.png",fullpage:true})
})
test("login", async () => {  
  await expect(await page.locator('//img[@title="Flipkart"]')).toBeVisible()
  //await expect(await page.locator('(//div[@class="_38VF5e"])[2]')).toBeVisible()  
})
//homepage
test("homepage", async () => {
  const count = await page.locator('[class="_1sdMkc LFEi7Z"]')
  await expect(count).toHaveCount(40)
  const tshirt = await page.locator('(//img[@class="_53J4C-"])[11]')
  await tshirt.hover()
  //await tshirt.screenshot({path:"downloads/screenshot/tshirt.png"})
  await tshirt.click()
})
/*test("buy now", async () => {
  const tshirt = await page.locator('(//img[@class="_53J4C-"])[11]')
  await tshirt.hover()
  //await tshirt.screenshot({path:"downloads/screenshot/tshirt.png"})
  await tshirt.click()
  //buy now
  await page.click('//button[text()="Buy Now"]')
  //await page.pause()
})*/
