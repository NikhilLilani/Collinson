# Manual test script - City search and 7 day activity ranking

## Preconditions
- App is installed on an Android phone and an iPhone
- Internet is on
- App is opened on the search screen
- Assumed behaviour is the same as listed in the README

## Main flow

| No. | Steps | Expected result |
|---|---|---|
| 1 | Open the app | Search box is shown |
| 2 | Tap the search box | Keyboard opens |
| 3 | Type "Mum" | Suggestions show, including Mumbai |
| 4 | Clear the box and type "Pun" | List updates and shows Pune, old results are gone |
| 5 | Tap "Pune" | Loading is shown, then results for Pune |
| 6 | Count the days | 7 days, each with a different date, in order |
| 7 | Open each day | Skiing, Surfing, Outdoor Sightseeing and Indoor Sightseeing are listed |
| 8 | Check each activity | Rank is between 1 and 10 and a reason is shown |
| 9 | Compare 2 days with the Open-Meteo forecast for the same city | Reason matches the weather, for example temperature and sky |
| 10 | Check the ranks against the weather | They make sense, for example indoor ranks well on a heavy rain day |

## Edge cases

| No. | Steps | Expected result |
|---|---|---|
| 11 | Type one letter | No suggestions |
| 12 | Type "Xyzabc" | "No city found" is shown |
| 13 | Type only spaces | No suggestions, no crash |
| 14 | Type numbers and symbols like "@#12" | "No city found" or no suggestions, no crash |
| 15 | Type "mumbai" and then "MUMBAI" | Same suggestions both times |
| 16 | Type a name with space or accent, like "New York" or "São Paulo" | Correct city is suggested |
| 17 | Type a name shared by many places, like "Springfield" | Each suggestion shows state or country |
| 18 | Type very fast, then delete and type another city | Suggestions match only the latest text |
| 19 | Type 100+ characters | No crash, layout does not break |
| 20 | Pick a hot city like Dubai | Skiing is ranked low and the reason says why |
| 21 | Pick a city far from the sea like Delhi | Surfing is ranked low or marked not suitable |
| 22 | Turn internet off and search | "No internet connection" is shown |
| 23 | Turn internet back on and search again | Results load without restarting the app |
| 24 | Use a slow network (2G/3G) | Loading is shown, app does not freeze |
| 25 | Search one city, then search another | Only the new city's results are shown |

## Mobile checks (Android and iOS)

| No. | Steps | Expected result |
|---|---|---|
| 26 | Rotate the phone on the results screen | Same results, layout is fine |
| 27 | Send the app to background and come back | Same screen and results |
| 28 | Get a phone call while results are loading | Results show after the call |
| 29 | Android: press back while suggestions are open | Keyboard or suggestions close, app stays open |
| 30 | iOS: tap outside the suggestions | Suggestions close |
| 31 | Turn on dark mode | Text is readable |
| 32 | Set the largest font size | Nothing is cut off or overlapping |
| 33 | Turn on TalkBack or VoiceOver | Search box, suggestions and results are read out |
| 34 | Change phone time zone and search a far city like Auckland | 7 days start from the correct date for that city (to be confirmed) |

## Questions for the product team
- Is the rank a position or a score? There are 4 activities but the range is 1 to 10.
- Does "next 7 days" include today?
- What should show for surfing in a city with no sea?

## Test result
Not executed yet, as no app build was shared.
