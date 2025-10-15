import {test,expect} from "@playwright/test"
/*
1.Open page
2.Type username student into Username field
3.Type password Password123 into Password field
4.Push Submit button
5.Verify new page URL contains practicetestautomation.com/logged-in-successfully/
6.Verify new page contains expected text ('Congratulations' or 'successfully logged in')
7.Verify button Log out is displayed on the new page
*/
test("postive login test",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
    
    await page.locator('//input[@name="username"]').fill("student")
    await page.locator('//input[@id="password"]').fill("Password123")
    await page.locator('//button[@id="submit"]').click()
    
    await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")
    
    const log = await page.locator('//h1[text()="Logged In Successfully"]')
    await expect(log).toHaveText("Logged In Successfully")
    
    await page.locator('//a[text()="Log out"]').click()
    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
})
/*Open page
Type username incorrectUser into Username field
Type password Password123 into Password field
Push Submit button
Verify error message is displayed
Verify error message text is Your username is invalid!
*/

test("negative username",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator('//input[@name="username"]').fill("student1")
    await page.locator('//input[@id="password"]').fill("Password123")
    await page.locator('//button[@id="submit"]').click()
    const invalid=await page.locator('//div[text()="Your username is invalid!"]')
    await expect(invalid).toHaveText("Your username is invalid!")

})
/*
Open page
Type username student into Username field
Type password incorrectPassword into Password field
Push Submit button
Verify error message is displayed
Verify error message text is Your password is invalid!
*/

test("negative password",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator('//input[@name="username"]').fill("student")
    await page.locator('//input[@id="password"]').fill("Password1233")
    await page.locator('//button[@id="submit"]').click()
    const invalidpass=await page.locator('//div[text()="Your password is invalid!"]')
    await expect(invalidpass).toHaveText("Your password is invalid!")
})