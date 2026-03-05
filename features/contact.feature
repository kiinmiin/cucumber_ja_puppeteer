Feature: Contact form submission
  As a user
  I want to submit a contact form
  So that I can send messages to the application owners

  Scenario: Successful contact form submission
    Given I am on the contact page
    When I fill in the contact form with valid data
    And I click the "Send" button
    Then I should see a success message "Message sent successfully!"

  Scenario: Contact form with missing required fields
    Given I am on the contact page
    When I leave required fields empty
    And I click the "Send" button
    Then the form should not submit and show validation errors

  Scenario: Contact form navigation
    Given I am on the home page
    When I click on the "Contact" link
    Then I should be on the contact page
    And the contact form should be visible