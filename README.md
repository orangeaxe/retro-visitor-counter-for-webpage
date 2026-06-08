# Retro Visitor Counter

A lightweight old-school visitor counter for websites, blogs, and WordPress pages.

It uses Firebase Realtime Database to store a visit count and displays the number in a retro counter style.

## Features

- Retro-style visitor counter
- Firebase Realtime Database backend
- WordPress-compatible HTML snippet
- Counts unique browser sessions by default
- Adjustable digit count
- Responsive display
- No build tools required
- Plain HTML, CSS, and JavaScript

## Quick Start

1. Create a Firebase project.
2. Enable Realtime Database.
3. Add the Firebase rules from `firebase/database.rules.json`.
4. Copy `snippets/wordpress-visitor-counter.txt`.
5. Replace the Firebase config placeholders.
6. Paste the snippet into a WordPress Custom HTML block or compatible HTML plugin.
7. Visit the page and confirm the number increments.

Full guide: [INSTALLATION.md](docs/INSTALLATION.md)

## Files

```text
retro-visitor-counter/
  README.md
  LICENSE
  .gitignore
  counter.html
  counter.css
  counter.js
  snippets/
    wordpress-visitor-counter.txt
  firebase/
    database.rules.json
  docs/
    INSTALLATION.md
    FIREBASE_SETUP.md
    WORDPRESS_SETUP.md
    FAQ.md
    TROUBLESHOOTING.md
  .github/
    ISSUE_TEMPLATE/
      bug_report.md
      feature_request.md
```

## How It Works

The script checks whether the visitor has already been counted during the current browser session. If not, it increments a value in Firebase Realtime Database.

The displayed count is padded with leading zeroes, so `42` can appear as:

```text
00042
```

## Configuration

```js
const COUNTER_PATH = "visitorCounter/count";
const DIGITS = 5;
const COUNT_ONCE_PER_SESSION = true;
```

## License

MIT License. See `LICENSE`.

## Disclaimer

This is a simple visitor counter, not an analytics platform. It does not provide fraud-proof counting, geolocation, user tracking, or detailed analytics.
