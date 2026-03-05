Feature: Navigation between pages
  As a user
  I want to navigate between different pages
  So that I can access all parts of the application

  Scenario: Navigate from home to login page
    Given I am on the home page
    When I click on the "Login" link
    Then I should be on the login page

  Scenario: Navigate from home to contact page
    Given I am on the home page
    When I click on the "Contact" link
    Then I should be on the contact page

  Scenario: Navigate from login to home page
    Given I am on the login page
    When I click on the "Home" link
    Then I should be on the home page   