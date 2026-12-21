# CureMeAbroad Group Chat

An offline group chat app for Android, built with React Native, Expo and TypeScript for the React Native Developer Assignment. Everything is stored on the device. There is no backend, login or external API.

## Features

**Required by the assignment**

- Group chat with sender names, avatars, day separators and a message composer
- Send messages; empty messages are rejected and the input clears after sending
- Quoted replies, with a preview above the composer that can be cancelled
- "Start time Saturday?" poll: vote, change your vote, live counts, result bars and a closed state
- Route card with a locally drawn illustration
- Typing indicator, simulated with a timer
- Messages, replies, votes and poll status are restored after a restart
- Reset demo data: tap **ⓘ** in the header, then **Reset demo data**

**Extras**

- Create polls and events, and share contacts and photos, from the **+** button
- A three-dot menu on every message: reply to any message, delete your own
- Group members answer your messages with simulated replies
- A button that jumps back to the latest message
- A few intentional jokes: the header back arrow, the call button, and tapping the group avatar five times

## Requirements

| Tool | Version |
| --- | --- |
| Node.js | 22.13 or newer (developed on 24) |
| npm | Included with Node.js |
| Android device | Android 7 or newer |

A local build also needs JDK 17 and the Android SDK (platform 37). A cloud build needs a free [Expo account](https://expo.dev/signup) instead.

## Run the app

The project uses a development build: a debug version of this app that loads its code from your computer.

**1. Install the dependencies**

```bash
npm install
```

**2. Build and install the development build** (once)

```bash
npx expo run:android --device
```

This needs JDK 17, the Android SDK and a phone with USB debugging on. To build in the cloud instead:

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile development
```

**3. Start the development server** (every time)

```bash
npx expo start
```

Open the development build on the phone and choose the server, or scan the QR code. The phone and computer must be on the same network.

Build again only after adding a library with native code, changing `app.json` or upgrading the Expo SDK. For a local build, run `npx expo prebuild --clean` first.

To try the app without building it, run `npx expo start --go` and open it in an Expo Go version that supports SDK 58.

Other commands:

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
```

## Build the APK

This is the standalone release app, which runs without a computer. Use either option. Both produce an installable `.apk`, not an `.aab`.

### Option A: EAS Build (cloud)

The `preview` profile in `eas.json` is set to output an APK.

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

The first run asks to link the project to your Expo account and to create a signing key. Accept both, then download the APK from the link shown when the build finishes.

### Option B: Gradle (local)

```bash
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleRelease        # Windows: gradlew.bat assembleRelease
```

The APK is created at `android/app/build/outputs/apk/release/app-release.apk`.

If Gradle cannot find the Android SDK, set its location first. On macOS:

```bash
export ANDROID_HOME="$HOME/Library/Android/sdk"
```

The `android/` folder is generated, so it is not committed. This build is signed with the default debug key, which is fine for installing directly but not for the Play Store.

### Install on a phone

Enable USB debugging, connect the phone, then run:

```bash
adb install -r path/to/app-release.apk
```

You can also copy the APK to the phone and open it there. If Android reports a signature conflict, uninstall the development build first; both use the same app ID.

## Project structure

```
src/
├── app/              Routes only (Expo Router)
├── features/chat/
│   ├── types.ts      Message type: shared fields, a `type`, and that type's fields
│   ├── data/         Demo conversation, members and bundled photos
│   ├── logic/        Pure functions: voting, validation, grouping, simulated replies
│   ├── state/        React contexts
│   ├── storage/      AsyncStorage load and save
│   ├── hooks/        Typing simulation and other chat hooks
│   ├── components/   Chat UI
│   └── screens/      Create and share forms, photo viewer
├── components/       Shared UI and form components
├── theme/            Colours, spacing and fonts
└── utils/            Date helpers
```

## How it works

- **One list of messages.** Each message has the shared fields, a `type`, and the fields for that type. Polls and events are stored inside their message.
- **State uses React Context only.** `useMessages` holds the data. `usePolls` and `useEvents` hold the actions for polls and events. `useChatStorage` handles saving and resetting.
- **Results are calculated, not stored.** Vote counts and bars come from the votes, so they cannot get out of step.
- **Saving is automatic.** Every change to the messages is written to AsyncStorage. Saving starts only after the saved chat has loaded.
- **The storage key has a version.** If the message format changes, older saved data is ignored and the demo chat loads.

## Main libraries

| Purpose | Library |
| --- | --- |
| Navigation | Expo Router |
| Storage | @react-native-async-storage/async-storage |
| Icons | lucide-react-native |
| Animation | react-native-reanimated |
| Illustrations | react-native-svg |
| Keyboard handling | react-native-keyboard-controller |

## Known limitations

- Messages exist only on this device. Other members and their replies are simulated.
- Photos shared by link need a connection the first time they load. The photos in the demo chat are bundled and work offline.
- The call button shows a joke dialog, because calls are outside the scope of this demo.
- The whole conversation is saved on every change. That suits a demo; a very long history would need a database such as SQLite.

## Credits

- Demo photos: [picsum.photos](https://picsum.photos) (Unsplash License)
- Font: Montserrat (SIL Open Font License)

Test results are in [TEST_NOTES.md](TEST_NOTES.md).
