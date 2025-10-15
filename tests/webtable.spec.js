import {test,expect} from "@playwright/test"

test("web table",async({page})=>{
    await page.goto("https://qavbox.github.io/demo/webtable/")
    //particulat text
    const cell=await page.locator("//table[@id='table02']/tbody/tr[2]/td[3]")
    const cellTxt=await cell.textContent();
    console.log(cellTxt);
    //particular Row
    const row=await page.locator("//table[@id='table02']/tbody/tr[5]")
    const rowTxt=await row.allTextContents();
    console.log(rowTxt);
    //particular column
    const column=await page.locator("//table[@id='table02']/tbody/tr/td[3]")
    const columnTxt=await column.allTextContents();
    console.log(columnTxt);
    //all data
    const alldata=await page.locator("//table[@id='table02']/tbody/tr/td")
    const alldataTxt=await alldata.allTextContents()
    console.log(alldataTxt);    
    })