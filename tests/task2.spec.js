import {test,expect} from "@playwright/test"

test("homepage",async({page})=>{
    await page.goto("https://www.flipkart.com/")
})