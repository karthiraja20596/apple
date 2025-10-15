import {test,expect} from "@playwright/test"

test("date picker",async({page})=>{
    await page.goto("https://air-datepicker.com/")
    //after two month to pick 22 date
    const nov=await page.locator("//div[@id='__next']//descendant::div[11]//descendant::div[@data-action='next']")
    await nov.dblclick()
    const date=await page.locator("(//div[@class='air-datepicker -inline-']//descendant::div[@class='air-datepicker-cell -day- -weekend-'])[7]")
    const datetxt=await date.innerText()
    console.log(datetxt)
    //before two month to pick 7 date
    const jul=await page.locator("//div[@class='air-datepicker--navigation']//child::div[@data-action='prev']")
    await jul.dblclick()
    const day=await page.locator("//div[@class='air-datepicker--content']//descendant::div[@data-date='10']")
    const daytxt=await day.innerText()
    console.log(daytxt)
})