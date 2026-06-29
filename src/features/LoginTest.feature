@login @bdd-tests
Feature: User Login

  @smoke @core
  Scenario Outline: <ID> Successful Login - Normal User
    Given user launch url "<URL>"
    When user login using username "<USERNAME>" and password "<PASSWORD>"
    Then user should land on Home page

    Examples:
      | ID | URL                        | USERNAME      | PASSWORD     |
      |  1 | https://www.saucedemo.com/ | standard_user | secret_sauce |

  @smoke @extended
  Scenario Outline: <ID> Unsuccessful Login - Locked Out User
    Given user launch url "<URL>"
    When user login using username "<USERNAME>" and password "<PASSWORD>"
    Then user should see an error message "<ERROR_MESSAGE>"

    Examples:
      | ID | URL                        | USERNAME        | PASSWORD     | ERROR_MESSAGE                         |
      |  1 | https://www.saucedemo.com/ | locked_out_user | secret_sauce | Sorry, this user has been locked out. |

  @smoke @extended
  Scenario Outline: <ID> Unsuccessful Login - Invalid Credentials
    Given user launch url "<URL>"
    When user login using username "<USERNAME>" and password "<PASSWORD>"
    Then user should see an error message "<ERROR_MESSAGE>"

    Examples:
      | ID | URL                        | USERNAME      | PASSWORD     | ERROR_MESSAGE                                               |
      |  1 | https://www.saucedemo.com/ | bcn34na       | secret_sauce | Username and password do not match any user in this service |
      |  2 | https://www.saucedemo.com/ | standard_user | gfhd34535    | Username and password do not match any user in this service |

  @sanity @extended
  Scenario Outline: <ID> Unsuccessful Login - Empty Credentials
    Given user launch url "<URL>"
    When user login using username "<USERNAME>" and password "<PASSWORD>"
    Then user should see an error message "<ERROR_MESSAGE>"
    # id(1) is deliberate failure to demonstrate screenshot/video capture on failure

    Examples:
      | ID | URL                        | USERNAME | PASSWORD     | ERROR_MESSAGE        |
      |  1 | https://www.saucedemo.com/ | abc123   |              | Username is required |
      |  2 | https://www.saucedemo.com/ |          | secret_sauce | Username is required |

  @sanity @extended
  Scenario Outline: <ID> Verify List Of Accepted Usernames
    Given user launch url "<URL>"
    Then user should see all the accepted usernames
      | USERNAMES               |
      | standard_user           |
      | locked_out_user         |
      | problem_user            |
      | performance_glitch_user |
      | error_user              |
      | visual_user             |

    Examples:
      | ID | URL                        |
      |  1 | https://www.saucedemo.com/ |
