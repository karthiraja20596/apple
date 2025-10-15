 import {test,expect} from "@playwright/test"

test("simple alert",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog',async dialog=>{
        console.log(dialog.type());
        console.log(dialog.message());
        expect (dialog.message("I am an alert box!"))
        await dialog.accept()
    })

    await page.click('//button[@id="alertBtn"]')
    await page.waitForTimeout(6000)
    //await page.pause()
 })
 test("confirmation alert",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on("cnf dialog",async dialog=>{
        console.log(dialog.type());
        console.log(dialog.message());
        await dialog.dismiss()      
        
    })
    await page.click('//button[@id="confirmBtn"]')
    await expect(page.locator('//p[@id="demo"]')).toHaveText("You pressed Cancel!")
    //await page.pause()
 })
 test("prompt alert",async({page})=>

    {
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog',async dialog=>
    {
        console.log(dialog.type());
        await dialog.accept("playwright")
    })
    await page.click('//button[@id="promptBtn"]')
    await expect (page.locator('//p[@id="demo"]')).toHaveText("Hello playwright! How are you today?")
    await page.pause()
 })
//task alert
test("simple alert",async ({page})=>
    {
    await page.goto("https://demo.automationtesting.in/Alerts.html")

    page.on('dialog',async({dialog})=>
        {
            console.log(dialog.type());
            console.log(dialog.message());
            expect(dialog.message()).toBe("I am an alert box!");
            await dialog.accept();
                     
    })
    //await page.click('//a[@aria-expanded="true"]')
    await page.click('//button[@class="btn btn-danger"]')
    await page.waitForTimeout(6000)
    //await page.pause()
})



