import {test,expect} from "@playwright/test"

test("single select dropdown",async({page})=>{
    //await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.locator('//select[@id="country"]').selectOption("Germany")
    //await page.locator('//select[@id="country"]').selectOption({value:"france"})
    //await page.locator('//select[@id="country"]').selectOption({index:5})

    //const cont=await page.locator('//select[@id="country"]/option').count()
    //console.log("count is:",cont);
    //const text=await page.locator('//select[@id="country"]').textContent()
    //console.log("country:",text);

    //await page.locator('//select[@id="colors"]').selectOption(["Red","Blue"])
    
    //task
    await page.goto("https://letcode.in/dropdowns")
    await page.locator('//select[@id="fruits"]').selectOption("Apple")
    await page.locator('//select[@id="superheros"]').selectOption(["Ant-Man","Aquaman","The Avengers","Iron Man"])
    const lang=await page.locator('//select[@id="lang"]').textContent()
    console.log("programming language:", lang);
    const val=await page.locator('//select[@id="country"]').selectOption('India')
    const val1=await page.locator('//select[@id="country"]').selectOption({value:"India"})
    console.log("country:",val1);
    console.log("country:",val);
    
    

    await page.pause()

})