 import {test,expect} from "@playwright/test"

 test("login homepage",async({page})=>{
    await page.goto("https://www.facebook.com/")
    await page.locator('//input[@name="email"]').fill("abcd@gmail.com")
    await page.locator('//input[@name="pass"]').fill("123456")
    await page.locator('//button[@name="login"]').click()
    await page.waitForTimeout(3000);
    await page.locator('//a[@class="_97w4"]').click()
    await page.locator('//a[@data-testid="open-registration-form-button"]').click()
 })