# Firebase Setup

Retro Visitor Counter uses Firebase Realtime Database.

## Create a Project

1. Visit Firebase Console.
2. Click **Add project**.
3. Name the project.
4. Disable Google Analytics unless you want it.
5. Finish setup.

## Add a Web App

1. Open the project.
2. Click the web icon: `</>`.
3. Register the app.
4. Copy the Firebase config object.

## Enable Realtime Database

1. Go to **Build → Realtime Database**.
2. Click **Create Database**.
3. Pick a location.
4. Choose locked mode or test mode.
5. After creation, go to the **Rules** tab.

## Database Rules

Use the rules in:

```text
firebase/database.rules.json
```

These rules allow public reading of the counter and controlled increment-style writes.

## Database Path

Default path:

```text
visitorCounter/count
```

You can change this in the snippet:

```js
const COUNTER_PATH = "visitorCounter/count";
```

## Notes on Security

This is a public counter. Any public client-side counter can be manipulated by a determined user.

The included rules are meant for a simple public visitor counter, not secure analytics or billing.
