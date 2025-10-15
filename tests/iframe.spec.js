import {test,expect} from "@playwright/test"

test("iframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
//     const frame=await page.frames()
//     console.log("frame length",frame.length);
//     for (let URL of frame){
//         console.log("url of the page",URL.url());
        
//     }

    const frame=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"})
    await frame.locator('[name="mytext1"]').fill("playwright")

//frame('')
 })    
test.only("childframe",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")
    const frame=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
    await frame.fill('[name="mytext3"]',"playwright")
    const child=await frame.childFrames()
    await child[0].locator('(//div[@class="AB7Lab Id5V1"])[2]').check()
    await page.pause()
})