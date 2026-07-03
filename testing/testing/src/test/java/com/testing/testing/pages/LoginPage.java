package com.testing.testing.pages;

import com.microsoft.playwright.Page;

public class LoginPage {

    private final Page page;

    public LoginPage(Page page) {
        this.page = page;
    }

    // Locators
    private final String username = "#username";
    private final String password = "#password";
    private final String submitButton = "#submit";

    // Actions
    public void enterUsername(String user) {
        page.locator(username).fill(user);
    }


    public void enterPassword(String pass) {
        page.locator(password).fill(pass);
    }

    public void clickLogin() {
        page.locator(submitButton).click();
    }

    public void login(String user, String pass) {
        enterUsername(user);
        enterPassword(pass);
        clickLogin();
    }

    public String getPageTitle() {
        return page.title();
    }
}