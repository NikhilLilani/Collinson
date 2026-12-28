# Manual test script

Not executed yet, as there is no app build.

Type: Positive, Negative or Edge (edge case).

## Search & Autocomplete

| ID | Type | Test case | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|
| SA-01 | Positive | Search screen opens | App is installed, internet on | 1. Tap the app icon<br>2. Wait for the screen to load | Search box is shown and empty |
| SA-02 | Positive | Keyboard opens | App open on search screen | 1. Tap the search box | Cursor is in the box and keyboard opens |
| SA-03 | Positive | Suggestions while typing | App open on search screen, internet on | 1. Tap the search box<br>2. Type "M", "u", "m" one letter at a time<br>3. Watch the list | List updates as you type and includes Mumbai |
| SA-04 | Positive | Suggestions update on new text | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Pun"<br>3. Clear the box<br>4. Type "Del" | Delhi is shown and Pune is gone |
| SA-05 | Positive | Search is not case sensitive | App open on search screen, internet on | 1. Tap the search box<br>2. Type "mumbai" and note the list<br>3. Clear<br>4. Type "MUMBAI" | Same suggestions both times |
| SA-06 | Negative | City does not exist | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Xyzabc" | "No city found" is shown, no crash |
| SA-07 | Edge | One letter | App open on search screen, internet on | 1. Tap the search box<br>2. Type "M" | No suggestions |
| SA-08 | Edge | Two letters | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mu" | Only places named exactly "Mu", or no suggestions |
| SA-09 | Edge | Only spaces | App open on search screen, internet on | 1. Tap the search box<br>2. Press space 5 times | No suggestions, no error, no crash |
| SA-10 | Edge | Numbers, symbols and emoji | App open on search screen, internet on | 1. Tap the search box<br>2. Type "@#12"<br>3. Clear<br>4. Type an emoji | "No city found" or no suggestions, no crash |
| SA-11 | Edge | Space and accent in name | App open on search screen, internet on | 1. Tap the search box<br>2. Type "New York"<br>3. Clear<br>4. Type "São Paulo" | Correct city is suggested both times |
| SA-12 | Edge | Same name in many places | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Springfield" | Each suggestion shows state or country so they can be told apart |
| SA-13 | Edge | Fast typing and deleting | App open on search screen, internet on | 1. Tap the search box<br>2. Type "London" very fast<br>3. Delete it at once<br>4. Type "Delhi" | Only suggestions for Delhi remain |
| SA-14 | Edge | Very long text | App open on search screen, internet on | 1. Tap the search box<br>2. Paste 200 characters | No crash and layout does not break |
| SA-15 | Edge | Edit text after selecting | Results for Mumbai are on screen | 1. Tap the search box<br>2. Change the text to "Pun" | New suggestions show; old results are not shown as Pune results |
| SA-16 | Edge | Keyboard search without selecting | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Press the search key on the keyboard | Stays on suggestions or asks to select a city, no crash |

## 7 Day Ranking

| ID | Type | Test case | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|
| RK-01 | Positive | Select a suggestion | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Pun"<br>3. Tap "Pune" | Loading is shown, then results for Pune |
| RK-02 | Positive | 7 days shown | Results for Mumbai are on screen | 1. Count the days<br>2. Note each date | 7 different dates, one after another, in order |
| RK-03 | Positive | All activities listed | Results for Mumbai are on screen | 1. Open each of the 7 days<br>2. Read the activity names | Skiing, Surfing, Outdoor Sightseeing and Indoor Sightseeing on every day |
| RK-04 | Positive | Rank and reason shown | Results for Mumbai are on screen | 1. Open each day<br>2. Check rank and reason of every activity | Rank is a whole number from 1 to 10; reason is not empty |
| RK-05 | Positive | Data matches Open-Meteo | Results for Mumbai are on screen | 1. Open the Open-Meteo forecast for Mumbai<br>2. Compare date, temperature and sky for 2 days | Reasons match the forecast |
| RK-06 | Positive | Ranking makes sense | App open on search screen, internet on | 1. Tap the search box<br>2. Select a city with heavy rain forecast<br>3. Open a rainy day | Indoor Sightseeing ranks better than Outdoor Sightseeing |
| RK-07 | Positive | Search a second city | Results for Mumbai are on screen | 1. Tap the search box<br>2. Clear it<br>3. Type "Del"<br>4. Tap "Delhi" | Only Delhi results are shown |
| RK-08 | Edge | Skiing in a hot place | App open on search screen, internet on | 1. Tap the search box<br>2. Select Dubai<br>3. Check Skiing | Skiing is ranked low and the reason explains why |
| RK-09 | Edge | Surfing in an inland city | App open on search screen, internet on | 1. Tap the search box<br>2. Select Delhi<br>3. Check Surfing | Surfing is ranked low or marked not suitable |
| RK-10 | Edge | Sub-zero temperature | App open on search screen, internet on | 1. Tap the search box<br>2. Select a very cold city<br>3. Check reasons | Minus temperatures show correctly |
| RK-11 | Edge | Double tap a suggestion | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Tap "Mumbai" twice quickly | Results open once, no duplicate screen |
| RK-12 | Edge | City in another time zone | App open on search screen, internet on | 1. Tap the search box<br>2. Select Auckland<br>3. Check the first date | First date follows the agreed rule (to be confirmed) |
| RK-13 | Edge | Date change at midnight | Results for Mumbai are on screen | 1. Keep the app open past midnight<br>2. Search Mumbai again | Old day is removed and 7 fresh days show |

## Network & API

| ID | Type | Test case | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|
| NW-01 | Negative | No internet | App open on search screen | 1. Turn on airplane mode<br>2. Tap the search box<br>3. Type "Mum" | "No internet connection" is shown |
| NW-02 | Negative | Internet lost after selecting | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Turn off internet<br>4. Tap "Mumbai" | Error message with a way to retry, no endless loading |
| NW-03 | Positive | Internet restored | No internet message is on screen | 1. Turn internet on<br>2. Type the city again<br>3. Select it | Results load without restarting the app |
| NW-04 | Negative | Weather service error | Proxy or mock set to return error 500 | 1. Open the app<br>2. Tap the search box<br>3. Type "Mum"<br>4. Tap "Mumbai" | Friendly error is shown, no crash or blank screen |
| NW-05 | Edge | Slow network | Network speed set to 2G | 1. Open the app<br>2. Tap the search box<br>3. Type "Mum"<br>4. Tap "Mumbai" | Loading is shown, then results or a timeout message |
| NW-06 | Edge | Switch Wi-Fi to mobile data | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Tap "Mumbai"<br>4. Turn Wi-Fi off while loading | Results load or retry is offered |

## Mobile Behaviour

| ID | Type | Test case | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|
| MB-01 | Positive | Android back with suggestions open | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Press back until the list closes | Keyboard and list close, app stays open |
| MB-02 | Positive | iOS tap outside | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Tap the screen title | Suggestions close |
| MB-03 | Positive | Rotate on results | Results for Mumbai are on screen | 1. Turn phone to landscape<br>2. Turn back to portrait | Same city and results, layout is fine |
| MB-04 | Positive | Background and resume | Results for Mumbai are on screen | 1. Go to home screen<br>2. Wait 30 seconds<br>3. Open the app | Same results are shown |
| MB-05 | Edge | Phone call while loading | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Tap "Mumbai"<br>4. Receive a call<br>5. End the call | Results are shown after the call |
| MB-06 | Edge | App killed and reopened | Results for Mumbai are on screen | 1. Close the app from recent apps<br>2. Open it again | App opens without crash on search screen or last results |
| MB-07 | Edge | Rotate while loading | App open on search screen, internet on | 1. Tap the search box<br>2. Type "Mum"<br>3. Tap "Mumbai"<br>4. Rotate at once | Loading finishes once and results show |

## Display & Accessibility

| ID | Type | Test case | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|
| DA-01 | Positive | Dark mode | Dark mode on | 1. Open the app<br>2. Tap the search box<br>3. Type "Mum"<br>4. Tap "Mumbai" | All text is readable |
| DA-02 | Edge | Largest font size | Phone font size set to largest | 1. Open the app<br>2. Tap the search box<br>3. Type "Mum"<br>4. Tap "Mumbai" | Nothing is cut off or overlapping |
| DA-03 | Positive | Screen reader | TalkBack or VoiceOver on | 1. Open the app<br>2. Tap the search box<br>3. Type "Mum"<br>4. Tap "Mumbai" | Search box, suggestions and results are read out clearly |
| DA-04 | Edge | Small screen | Small screen phone | 1. Open the app<br>2. Tap the search box<br>3. Type "Mum"<br>4. Tap "Mumbai" | All activities can be seen by scrolling |
