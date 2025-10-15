import {test,expect} from "@playwright/test"

test("simple alert",async({page})=>{

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")

    page.on("dialog",async dialog=>{
        console.log(dialog.message());
        await dialog.accept()
        
    })
    await page.locator('//button[text()="Double-Click Me To See Alert"]').dblclick()


})