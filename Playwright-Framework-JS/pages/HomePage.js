const { BasePage } = require('./BasePage');

class HomePage extends BasePage {

    constructor(page) {

        super(page);

        this.logo = page.locator("img");

    }

    async openHomePage() {

        await this.open('/');

    }

}

module.exports = { HomePage };