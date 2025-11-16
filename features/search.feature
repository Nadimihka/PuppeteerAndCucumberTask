Feature: sinema

    Scenario: First link with site
        Given user is on "/client" page
        When I do nothing
        Then user sees "Идёмвкино"

    Scenario: Should buy ticket
        Given user is on "/client" page
        When user choose day and film and place
        Then user sees his place "6/2"

    Scenario: Сouldn't buy ticket if place already booked
        Given user is on "/client" page
        When user chose day and film and wants to choose place which has been already booked
        Then user sees that this place couldn't be booked