
import {test,expect} from "@playwright/test"

test("builtin",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
  const logo= await page.getByAltText("company-branding")
  await expect(logo).toBeVisible()

  await page.getByPlaceholder("Username").fill("Admin")
  await page.getByPlaceholder("password").fill("admin123")
  await page.getByRole("button",{name:"Login"}).click()
  await expect (page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
})
