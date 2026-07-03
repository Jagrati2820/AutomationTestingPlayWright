package com.testing.testing.tests;

import com.testing.testing.base.BaseTest;
import com.testing.testing.pages.LoginPage;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

public class TestingApplicationTests extends BaseTest {

	@Test
	public void validLoginTest() {

		LoginPage loginPage = new LoginPage(page);

		loginPage.login("student", "Password123");

		page.waitForTimeout(5000);

		Assertions.assertTrue(
				page.url().contains("logged-in-successfully"),
				"Login Failed!"
		);

		System.out.println("Login Successful");
	}
}