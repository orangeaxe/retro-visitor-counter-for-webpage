# Installation Guide

This guide walks through installing Retro Visitor Counter on a WordPress site.

## Requirements

You need:

- A website or WordPress site where you can paste custom HTML/JavaScript
- A Google account
- A Firebase project
- Firebase Realtime Database enabled

## Step 1: Create a Firebase Project

1. Go to Firebase Console.
2. Click **Add project**.
3. Give the project a name, such as `Retro Visitor Counter`.
4. Google Analytics is optional. You can disable it.
5. Finish creating the project.

See: `docs/FIREBASE_SETUP.md`

## Step 2: Enable Realtime Database

1. In Firebase, open your project.
2. Go to **Build → Realtime Database**.
3. Click **Create Database**.
4. Choose a database region.
5. Start in locked mode or test mode.

You will replace the rules later.

## Step 3: Add Database Rules

Open:

```text
firebase/database.rules.json
```

Copy the contents into:

```text
Firebase → Realtime Database → Rules
```

Publish the rules.

## Step 4: Create a Web App in Firebase

1. In Firebase Project Settings, click the web icon: `</>`.
2. Register the app.
3. Firebase will show a configuration object.
4. Copy the values into the visitor counter snippet.

The config looks like:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 5: Add the Counter to WordPress

1. Open `snippets/wordpress-visitor-counter.txt`.
2. Replace the Firebase config placeholders.
3. In WordPress, add a **Custom HTML** block.
4. Paste the snippet.
5. Save or publish the page.
6. Visit the page in a browser.

## Step 6: Verify

The counter should display:

```text
00001
```

or another padded number.

Open the page in a different browser or private window to test increments.

## Recommended First Settings

```js
const COUNTER_PATH = "visitorCounter/count";
const DIGITS = 5;
const COUNT_ONCE_PER_SESSION = true;
```
