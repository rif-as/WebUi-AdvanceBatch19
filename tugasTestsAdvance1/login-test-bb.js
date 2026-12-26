<<<<<<< HEAD
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Add user belajarbareng", function () {
    before(async function (){
        const options = new chrome.Options();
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

    beforeEach(async function () {
        await driver.get("https://belajar-bareng.onrender.com/");

        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await signIn.click();

        await driver.sleep(500);
    });

    after(async function (){
        if (driver){
            await driver.quit();
        };
    });

    afterEach(async function () {
        await driver.manage().deleteAllCookies();
    });

    it("Should Succes Add User", async function () {   
        let addUser = await driver.findElement({id : "add-user-button"});
        await addUser.click();
    
        const idName = `Nama${(String.fromCharCode(Math.floor(Math.random() * (122 - 97) + 97)))}${(String.fromCharCode(Math.floor(Math.random() * (122 - 97) + 97)))}`;
        const idAge = Math.floor(Math.random()*100);
    
        let userId = await driver.findElement({id : "add-username"});
        let userAge = await driver.findElement({id : "add-user-age"});
        let submitUser = await driver.findElement({id : "submit-new-user"});
    
        await userId.sendKeys(idName);
        await userAge.sendKeys(idAge);
        await submitUser.click();
    
        await driver.sleep(1000);
    
        let userAdded = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='success-added']")
            ),
            1000
        )
    
        assert.strictEqual(
            await userAdded.isDisplayed(),
            true
        );
    });
=======
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Add user belajarbareng", function () {
    before(async function (){
        const options = new chrome.Options();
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

    beforeEach(async function () {
        await driver.get("https://belajar-bareng.onrender.com/");

        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await signIn.click();

        await driver.sleep(500);
    });

    after(async function (){
        if (driver){
            await driver.quit();
        };
    });

    afterEach(async function () {
        await driver.manage().deleteAllCookies();
    });

    it("Should Succes Add User", async function () {   
        let addUser = await driver.findElement({id : "add-user-button"});
        await addUser.click();
    
        const idName = `Nama${(String.fromCharCode(Math.floor(Math.random() * (122 - 97) + 97)))}${(String.fromCharCode(Math.floor(Math.random() * (122 - 97) + 97)))}`;
        const idAge = Math.floor(Math.random()*100);
    
        let userId = await driver.findElement({id : "add-username"});
        let userAge = await driver.findElement({id : "add-user-age"});
        let submitUser = await driver.findElement({id : "submit-new-user"});
    
        await userId.sendKeys(idName);
        await userAge.sendKeys(idAge);
        await submitUser.click();
    
        await driver.sleep(1000);
    
        let userAdded = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='success-added']")
            ),
            10000
        )
    
        assert.strictEqual(
            await userAdded.isDisplayed(),
            true
        );
    });
>>>>>>> 79f62d56d15be73fb20904996522f3afa9170e65
});