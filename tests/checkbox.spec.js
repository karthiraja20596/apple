/*import {test,expect} from "@playwright/test"

test("checkbox",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('//input[@id="male"]').check()
    await expect (page.locator('//input[@id="male"]')).toBeChecked()
    await expect (page.locator('//input[@id="female"]')).not.toBeChecked()
    await page.locator('//input[@id="female"]').uncheck()

    await page.locator('//input[@id="wednesday"]').check()
    await expect (page.locator('//input[@id="wednesday"]')).toBeChecked()
    await page.locator('//input[@id="wednesday"]').uncheck()

    await page.pause()
})*/
import {test,expect} from "@playwright/test"

test("multi checkbox",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    const locat=['//input[@id="tuesday"]','//input[@id="thursday"]','//input[@id="friday"]']

    for(let print of locat){
        await page.locator(print).check()
        await expect (page.locator(print)).toBeChecked()
    }

})