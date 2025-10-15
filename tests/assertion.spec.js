import {test,expect} from "@playwright/test"

test("assertion",async({page})=>{
    await page.goto("https://www.facebook.com/")
    await expect(page).toHaveURL("https://www.facebook.com/")
    await expect(page).toHaveTitle("Facebook – log in or sign up")
    const logo=await page.locator('//img[@class="fb_logo _8ilh img"]')
    await expect(logo).toBeVisible()
    const fn=await page.locator('//input[@name="email"]')
    await expect(fn).toBeEnabled()
   // await expect(fn).toBeDisabled()
   
})