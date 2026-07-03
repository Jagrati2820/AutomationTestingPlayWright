package com.testing.testing;

import com.microsoft.playwright.*;

public class LoginTest {

    public static void main(String[] args) {

        try (Playwright playwright = Playwright.create()) {

            Browser browser = playwright.chromium().launch(
                    new BrowserType.LaunchOptions()
                            .setHeadless(false));

            Page page = browser.newPage();

            page.navigate("https://practicetestautomation.com/practice-test-login/");

            System.out.println(page.title());

            page.waitForTimeout(5000);

            browser.close();
        }
    }
}