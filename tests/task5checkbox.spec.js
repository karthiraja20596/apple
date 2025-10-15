import {test,expect} from "@playwright/test"

/*test("radio and checkbox button",async({page})=>{
    await page.goto("https://letcode.in/radio")
    //select any one
    await page.locator('//input[@id="yes"]').check()
    await expect(page.locator('//input[@id="yes"]')).toBeChecked()
})
//Cofirm you can select only one radio button
test("Cofirm you can select only one radio button",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await page.locator('//input[@id="one"]').check()
    await expect(page.locator('//input[@id="one"]')).toBeChecked()
    await expect (page.locator('//input[@id="two"]')).not.toBeChecked()
})   
//Find which one is selected
test("Find which one is selected",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await expect(page.locator('//input[@id="foo"]')).toBeEnabled()
}) 
//Confirm last field is disabled
test("Confirm last field is disabled",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await expect(page.locator('//input[@id="maybe"]')).not.toBeChecked()})*/
//find the bug
test("find the bug",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await page.locator('//input[@id="nobug"]').check()
    await page.locator('//input[@id="bug"]').check()
    //only one checked
    //await expect (page.locator('//input[@id="nobug"]')).not.toBeChecked()
    await expect(page.locator('//input[@id="bug"]')).toBeChecked()

})
//Find which one is selected
test("Find which one is selected",async({page})=>{
    await page.goto("https://letcode.in/radio")
    let foocheck=await page.locator('//input[@id="foo"]').isChecked()
    let barcheck=await page.locator('//input[@id="notfoo"]').isChecked()
    console.log(`foochecked:${foocheck},bar checked:${barcheck}`);//backticks
})
//Confirm last field is disabled
test("Confirm last field is disabled",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await expect(page.locator('//input[@id="maybe"]')).toBeDisabled()
})
//Find if the checkbox is selected remember me
test("Find if the checkbox is selected remember me",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await expect (page.getByLabel(" Remember me ")).toBeChecked()
})
//Accept the T&C
test("Accept the T&C",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await expect (page.getByLabel(" I agree to the FAKE terms and conditions ")).not.toBeChecked()
})