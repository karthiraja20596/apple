import {test,expect} from "@playwright/test"
test("mouse actions",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('//span[text()="Fresh"]/parent::a').hover()
    await expect(await page.locator('[alt="Amazon Fresh"]')).toBeVisible()
})
test("double click",async({page})=>{
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")

    page.on("dialog",async dialog=>{
        console.log(dialog.message());
        await dialog.accept()
        
    })
    await page.locator('//button[text()="Double-Click Me To See Alert"]').dblclick()
})
test ("scroll",async ({page})=>{
    await page.goto("https://infinite-scroll.com/demo/full-page/")

    await page.mouse.wheel(0,1000)
    await page.mouse.wheel(0,-1000)
})
test("drag and drop",async({page})=>{
    await page.goto("https://testautomationcentral.com/demo/drag_and_drop.html")
    
    const source=page.locator('#draggable')
    const target=page.locator('#droppable')

    await source.dragTo(target)
})
