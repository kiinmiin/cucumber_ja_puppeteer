Feature: User login functionality
  As a user
  I want to log in to the application
  So that I can access protected areas

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter username "test" and password "test"
    And I click the "Login" button
    Then I should be redirected to the dashboard page

  Scenario: Failed login with invalid credentials
    Given I am on the login page
    When I enter username "wrong" and password "wrong"
    And I click the "Login" button
    Then I should see an error message "Invalid credentials"

  Scenario: Login form validation
    Given I am on the login page
    When I leave the username and password fields empty
    And I click the "Login" button
    Then the form should not submit and show validation errors