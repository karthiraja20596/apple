import {test,expect} from "@playwright/test"
let context;
var page;
test.beforeAll(async({browser})=>{
    context=await browser.newContext();
    console.log("new browser session created");
    })

test.afterAll(async()=>{
    await context.close();
    console.log("browser closed");
    })
test.beforeEach(async({page})=>{
    page= await context.newPage();

    await page.goto("https://www.saucedemo.com/v1/")
    await page.fill('[id="user-name"]',"standard_user")
    await page.fill('[placeholder="Password"]',"secret_sauce")
    await page.click('[id="login-button"]')
    console.log("execute before the each test");   
})
/*test.afterEach(async()=>{
    await page.close();
    console.log("page closed");
    
})
test("count",async()=>{
    const count=await page.locator('.inventory_item_name')
    await expect(count).toHaveCount(6);

})*/
