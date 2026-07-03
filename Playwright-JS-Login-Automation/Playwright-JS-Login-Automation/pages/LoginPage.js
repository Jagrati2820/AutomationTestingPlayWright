class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#submit');
    }

    async open() {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    async login(user, pass) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;