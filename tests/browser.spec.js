/*import {test,expect} from "@playwright/test"

test("open the FB page",async({page})=>{
    await page.goto("https://www.facebook.com/stylishraja.ravi")
})
import {test,expect} from "@playwright/test"

test("login",async({page})=>{
    await page.goto("https://www.facebook.com/")
    await page.locator('[id="email"]').fill("dummy@gmail.com")
    await page.locator('[name="pass"]').fill("123456")
    await page.locator('[name="login"]').click
})*/
import {test,expect} from "@playwright/test"

test("login",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator('[name="username"]').fill("Admin")
    await page.locator('[placeholder="Password"]').fill("admin123")
    await page.locator('[type="submit"]').click
})
