import {test,expect} from "@playwright/test"
test("file upload",async({page})=>{
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    const x="C:\\Users\\Karthick\\Downloads\\pivot-table-sample-data.xls" //use double dash file name xls
    await page.locator('[id="filesToUpload"]').setInputFiles(x)
})
test("multiple file upload",async({page})=>{
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
    const x="C:\\Users\\Karthick\\Downloads\\pivot-table-sample-data.xls" //use double dash file name xls
    const y="C:\\Users\\Karthick\\Downloads\\Sample-sales-data-excel.xls"
    await page.locator('[id="filesToUpload"]').setInputFiles([x,y])
})
test.only("download",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/download")
    
    
    const [download]=await Promise.all([
        page.waitForEvent("download"),
        await page.click('//a[text()="SomeFile.txt"]')
    ])
    
    const filepath="downloads/SomeFile.txt"
    await download.saveAs(filepath)

})
test("download",async({page})=>{
    const download1=page.locator("")
})