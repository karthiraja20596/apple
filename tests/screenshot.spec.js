import {test,expect} from "@playwright/test"
test("swag screenshot",async({page})=>{
    await page.goto("https://www.saucedemo.com/v1/")
    await page.screenshot({path:"downloads//screenshot//swagfull.png",fullpage:true})
    const x=await page.locator('[class="login_credentials_wrap-inner"]')
    await x.screenshot({path:"downloads/screenshot/swag.png"}) 
})
