# Test Notes

Tested with the release APK on a physical Android phone.

| | |
| --- | --- |
| Phone model | _fill in_ |
| Android version | _fill in_ |
| Test date | _fill in_ |
| App version | 1.0.0 |

Write **Pass** or **Fail** in the Result column.

## Core features

| # | Steps | Expected | Result |
| --- | --- | --- | --- |
| 1 | Install the APK and open the app | The chat opens without a crash | |
| 2 | Type a message and send it | It appears at the bottom and the input clears | |
| 3 | Leave the input empty, or type only spaces | The send button stays disabled | |
| 4 | Tap the dots on a message, tap **Reply**, then send | The new message shows the original as a quote | |
| 5 | Start a reply, then tap **✕** | The preview closes and the next message has no quote | |
| 6 | Vote 7:30 AM in the start time poll | The option is highlighted; counts and bars update | |
| 7 | Change the vote to 9:00 AM | The vote moves and the total stays the same | |
| 8 | Tap **End poll** and confirm | The poll shows Closed and voting is disabled | |
| 9 | Send a message and wait | A member is shown typing, then replies | |
| 10 | Open the keyboard, then scroll through the chat | Nothing is hidden, cut off or overlapping | |

## Persistence

| # | Steps | Expected | Result |
| --- | --- | --- | --- |
| 11 | After tests 2 to 8, close the app fully and reopen it | Messages, replies, votes and the closed poll are restored | |
| 12 | Tap **ⓘ**, then **Reset demo data**, and confirm | The original chat returns and the poll is open again | |

## Offline

| # | Steps | Expected | Result |
| --- | --- | --- | --- |
| 13 | Turn on Airplane Mode with Wi-Fi off, then reopen the app | The chat, demo photos and fonts load | |
| 14 | Send, reply and vote while offline, then restart the app | Everything works and is restored | |

## Extras

| # | Steps | Expected | Result |
| --- | --- | --- | --- |
| 15 | Create a poll, an event and a contact with **+** | Each appears in the chat | |
| 16 | Tap **+**, **Photo**, **Use a demo photo**, then send (online) | The photo appears and opens full screen | |
| 17 | Delete one of your own messages | It is removed; replies to it say the original is unavailable | |
| 18 | Press the Android back button with a menu or reply open | It closes the menu or reply, not the app | |

## Known limitations

- Members other than you, and their replies, are simulated on the device.
- Photos shared by link need a connection the first time they load.
- The call button and header back arrow show intentional joke dialogs.
