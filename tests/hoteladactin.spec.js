import {test,expect} from "@playwright/test"
test("adactin hotel booking",async({page})=>{
    await page.goto("https://adactinhotelapp.com/")
    await page.fill('[id="username"]',"karthick1122")
    await page.fill('[id="password"]',"rk7654321")
    await page.click('#login')
    //search hotel
    await page.selectOption('[id="location"]',"London")
    await page.selectOption('[id="hotels"]',"Hotel Sunshine")
    await page.selectOption('[id="room_type"]',"Super Deluxe")
    await page.selectOption('[id="room_nos"]',"2 - Two")
    await page.locator('[id="datepick_in"]').fill("10/09/2025")
    await page.locator('[id="datepick_out"]').fill("15/09/2025")
    await page.selectOption('[id="adult_room"]',"1 - One")
    await page.selectOption('[id="child_room"]',"0 - None")
    await page.click('[id="Submit"]')
    //select hotel
    await page.locator('[type="radio"]').check()
    await page.click('[id="continue"]')
    //book a hotel
    await expect(page.locator('[id="hotel_name_dis"]')).toHaveValue("Hotel Sunshine");
    await expect(page.locator('[id="location_dis"]')).toHaveValue("London")
    await expect(page.locator('[id="room_type_dis"]')).toHaveValue("Super Deluxe")
    await expect(page.locator('[id="total_days_dis"]')).toHaveValue("5 Day(s)")
    await expect(page.locator('[id="room_num_dis"]')).toHaveValue("2 Room(s)")
    await expect(page.locator('[id="final_price_dis"]')).toHaveValue("AUD $ 2623.5")
    await page.fill('[id="first_name"]',"karthick");
    await page.fill('[id="last_name"]',"raja");
    await page.fill('[id="address"]',"vellichandai,dharmapuri");
    await page.fill('[id="cc_num"]',"7568 9876 4967")
    await page.selectOption('[id="cc_type"]',"Master Card")
    await page.selectOption('[id="cc_exp_month"]',"March")
    await page.selectOption('[id="cc_exp_year"]',"2026")
    await page.fill('[id="cc_cvv"]',"0456")
    await page.click('[id="book_now"]')
    await expect(page).toHaveURL("https://adactinhotelapp.com/BookHotel.php")
})
