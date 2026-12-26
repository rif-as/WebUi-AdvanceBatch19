const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Login Test", function () {
    beforeEach(async function (){
        const options = new chrome.Options();
        //options.addArguments("--headless");
        options.addArguments("--disable-features=PasswordLeakDetection");

        options.setUserPreferences({
            "credentials_enable_service": false,
            "profile.password_manager_enabled": false,
            "profile.password_manager_leak_detection": false
        });

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });
/*
    afterEach(async function (){
        await driver.manage().deleteAllCookies();
        if (driver){
            await driver.quit();
        };
    });
*/
    it("Succes Login", async function () { 
        await driver.get("https://belajar-bareng.onrender.com/");

        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await signIn.click();
        await driver.sleep(1000);

        let title = await driver.getTitle();
        assert.strictEqual(title, "User Management");
    });

    it("Login with wrong Password", async function () { 
        await driver.get("https://belajar-bareng.onrender.com/");

        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});
        
        await username.sendKeys("belajarbareng");
        await password.sendKeys("admin123");
        await signIn.click();
        await driver.sleep(1000);

        let userAdded = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='error-login']")
            ),
            10000
        )
    
        assert.strictEqual(
            await userAdded.isDisplayed(),
            true
        );
    });

    it("Login with wrong Username", async function () { 
        await driver.get("https://belajar-bareng.onrender.com/");
        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("admin123");
        await password.sendKeys("belajarbareng");
        await signIn.click();
        await driver.sleep(1000);

        let userAdded = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='error-login']")
            ),
            10000
        )
    
        assert.strictEqual(
            await userAdded.isDisplayed(),
            true
        );
    });

    it("Login with wrong Username & Password", async function () { 
        await driver.get("https://belajar-bareng.onrender.com/");
        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("admin123");
        await password.sendKeys("admin123");
        await signIn.click();
        await driver.sleep(1000);

        let userAdded = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='error-login']")
            ),
            10000
        )
    
        assert.strictEqual(
            await userAdded.isDisplayed(),
            true
        );
    });

    it.only("Empty Username & Password", async function () { 
        await driver.get("https://belajar-bareng.onrender.com/");
        let hint = await driver.findElement(By.xpath("//*[@class='hint-toggle']"));

        await hint.click();

        let idHint = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='credential-hint']")
            ),
            10000
        )
    
        assert.strictEqual(
            await idHint.isDisplayed(),
            true
        );
    });
})