const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Login to CURA Healthcare", function () {
    before(async function (){
        const options = new chrome.Options();
        options.addArguments("--headless");

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    after(async function (){
        if (driver){
            await driver.quit();
        }
    });

    afterEach(async function () {
        await driver.manage().deleteAllCookies();
    });
    
    it("Login user",async function () {
        await driver.get("https://katalon-demo-cura.herokuapp.com/");
        let makeApoinment   = await driver.findElement({id : "btn-make-appointment"});
        await makeApoinment.click();
        await driver.sleep(500);

        let username = await driver.findElement({id : "txt-username"});
        let password = await driver.findElement({id : "txt-password"});
        let loginBtn = await driver.findElement({id : "btn-login"});

        await username.sendKeys("John Doe");
        await password.sendKeys("ThisIsNotAPassword");
        await loginBtn.click();
        await driver.sleep(500);

        let apointmentPage = await driver.wait(
                    until.elementLocated(
                        By.xpath("//*[@id='combo_facility']")
                    ),
                    10000
                )
            
        assert.strictEqual(
            await apointmentPage.isDisplayed(),
            true
        );
    });
});