# FitLifeTracker

A lightweight fitness tracking mobile application built with React Native and Expo. FitLifeTracker lets you record an exercise type and its duration, then review your saved activities and total recorded exercise time.

## Features

- Record activities from a predefined list: Walking, Running, Cycling, Yoga, and Workout.
- Enter exercise duration in minutes.
- Automatically fill in the current local date in `YYYY-MM-DD` format.
- Validate the selected activity and duration before enabling save. Duration must be a positive number.
- Save activity records locally on the device using AsyncStorage.
- Browse saved activities, including each activity's name, date, and duration.
- See the total duration across the activities currently loaded in the history.
- Refresh the activity list whenever the Activity History tab gains focus.
- Use a simple bottom-tab layout to switch between adding an activity and viewing history.

## Technologies and Libraries

The versions below are the versions/ranges declared in `package.json`.

| Dependency | Declared version | Purpose |
| --- | --- | --- |
| `expo` | `~54.0.36` | Expo SDK and development tooling |
| `react` | `19.1.0` | UI component library |
| `react-native` | `0.81.5` | Cross-platform mobile UI framework |
| `@react-native-async-storage/async-storage` | `2.2.0` | Persistent local key-value storage |
| `@react-native-picker/picker` | `2.11.1` | Activity selection control |
| `@react-navigation/native` | `^7.5.2` | Navigation container and focus lifecycle |
| `@react-navigation/bottom-tabs` | `^7.22.0` | Bottom-tab navigation |
| `react-native-safe-area-context` | `~5.6.0` | Safe-area-aware screen layout |
| `react-native-screens` | `~4.16.0` | Native screen support for React Navigation |
| `expo-status-bar` | `~3.0.9` | Expo status bar integration |
| `react-dom` | `19.1.0` | React DOM support for web |
| `react-native-web` | `^0.21.0` | React Native components on the web |

## Application Screens

### Add Activity

The Add Activity tab contains a Picker populated from the app's activity options, a numeric duration field, and a read-only date field. The date is generated from the device's current local date. The Save Activity button remains disabled until an activity is selected and the duration is a positive number.

When a valid activity is saved, the app creates a unique record ID, stores the activity locally, shows a success message, and clears the activity and duration fields. The date is then refreshed.

### Activity History

The Activity History tab uses React Navigation's `useFocusEffect` to read saved records from local storage whenever the screen gains focus. It displays:

- The combined exercise duration for all loaded records.
- Each activity's name, date, and duration in a `FlatList`.
- An empty-state message when there are no saved activities.

If saving or loading from storage fails, the app displays an error alert.

## Project Structure

```text
FitLifeTracker/
├── App.js                              # Navigation container and bottom tabs
├── index.js                            # Registers the Expo root component
├── app.json                            # Expo app configuration
├── .gitignore                          # Excludes generated and local files
├── README.md                           # Project documentation
├── package.json                        # Dependencies and npm scripts
├── package-lock.json                   # Locked npm dependency tree
├── assets/
│   ├── adaptive-icon.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
└── src/
    ├── components/
    │   └── AppHeader.js                # Shared app title and subtitle
    ├── screens/
    │   ├── AddActivityScreen.js         # Activity entry form
    │   └── ActivityHistoryScreen.js     # Saved activity list and total
    └── utils/
        └── storage.js                  # Activity options, date, and storage helpers
```

## Installation and Setup

### Prerequisites

- Node.js and npm.
- Expo Go on a compatible mobile device, or an Android emulator for local Android testing.
- For iOS Simulator testing, a Mac with Xcode is required. On other platforms, use a physical iOS device with Expo Go.

### Install dependencies

From the project root, install the exact dependency tree recorded in `package-lock.json`:

```bash
npm ci
```

The key app dependencies are declared in `package.json` and listed in the [Technologies and Libraries](#technologies-and-libraries) section.

## Run the Application

Start the Expo development server:

```bash
npm start
```

Scan the displayed QR code with Expo Go to open the app on a compatible device. For platform-specific launch commands, use the scripts already defined in `package.json`:

| Command | Target |
| --- | --- |
| `npm run android` | Android device or configured emulator |
| `npm run ios` | iOS device or configured simulator |
| `npm run web` | Web browser |

The platform commands invoke Expo with the corresponding target. A local iOS Simulator is only available on macOS; the regular `npm start` command can be used to connect a physical device through Expo Go.

## Application Workflow

1. Open **Add Activity** from the bottom tab bar.
2. Choose an activity type from the Picker.
3. Enter a positive exercise duration in minutes.
4. Confirm the automatically generated, read-only date.
5. Tap **Save Activity**. On success, the record is stored locally and the form fields are reset.
6. Open **Activity History**. When the tab gains focus, the app loads the latest saved records and recalculates the total duration.

## Data Storage and Management

Activity records are stored on the device through AsyncStorage under the key `@fitness_activities`. The storage helper reads the current JSON array, appends each new record, and writes the updated array back. Each record contains an ID, activity name, duration in minutes, and date.

This is local storage: the project does not currently implement a server, user accounts, or cloud synchronization. Records are read again when Activity History receives focus. The total shown is the sum of the durations in the loaded record list.

## Screenshots

Screenshots are not included in the repository yet. Add captures to `docs/screenshots/` and replace these placeholders when available.

| Screen | Screenshot |
| --- | --- |
| Add Activity | _Screenshot placeholder_ |
| Activity History | _Screenshot placeholder_ |

## Possible Future Enhancements

These are ideas for future versions and are not currently implemented:

- Edit or delete a saved activity.
- Filter or sort activity history.
- Add charts, goals, or progress summaries.
- Export activity data or synchronize it with a backend.

## Author and Project Information

- **Project:** FitLifeTracker – Fitness Tracking Mobile Application
- **Version:** `1.0.0`
- **Author:** Dharshith Erra
