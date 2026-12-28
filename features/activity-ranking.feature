Feature: Activity ranking for a city
  As a mobile app user
  I want to search for a city or town
  So that I can see which activities are good for the next 7 days

  Background:
    Given the app is open on the search screen

  Scenario: Suggestions show while the user is typing
    When the user types "Mum" in the search box
    Then "Mumbai" is shown in the suggestions

  Scenario: Suggestions change when the user types something else
    When the user types "Pun" in the search box
    Then "Pune" is shown in the suggestions
    When the user types "Del" in the search box
    Then "Delhi" is shown in the suggestions
    And "Pune" is not shown in the suggestions

  Scenario: Selecting a suggestion shows 7 days of results
    When the user types "Mum" in the search box
    And the user selects "Mumbai" from the suggestions
    Then results for 7 days are shown

  Scenario: Every day shows complete details for all activities
    When the user types "Mum" in the search box
    And the user selects "Mumbai" from the suggestions
    Then every day shows a date and these activities with a rank and a reason
      | Skiing              |
      | Surfing             |
      | Outdoor Sightseeing |
      | Indoor Sightseeing  |

  Scenario: One letter does not show suggestions
    When the user types "M" in the search box
    Then no suggestions are shown

  Scenario: A city that does not exist
    When the user types "Xyzabc" in the search box
    Then the message "No city found" is shown

  @rotation
  Scenario: Results stay after rotating the phone
    When the user types "Mum" in the search box
    And the user selects "Mumbai" from the suggestions
    And the user rotates the phone
    Then results for 7 days are shown

  Scenario: Results stay after the app goes to the background
    When the user types "Mum" in the search box
    And the user selects "Mumbai" from the suggestions
    And the user sends the app to the background and comes back
    Then results for 7 days are shown

  @android
  Scenario: Android back button closes the suggestions
    When the user types "Mum" in the search box
    And "Mumbai" is shown in the suggestions
    And the user presses the Android back button
    Then no suggestions are shown

  @ios
  Scenario: Tapping outside closes the suggestions on iPhone
    When the user types "Mum" in the search box
    And "Mumbai" is shown in the suggestions
    And the user taps on the screen title
    Then no suggestions are shown

  @android @offline
  Scenario: No internet connection
    Given the internet is turned off
    When the user types "Mum" in the search box
    Then the message "No internet connection" is shown
