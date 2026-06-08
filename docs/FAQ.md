# FAQ

## Does this count unique visitors?

By default, it counts once per browser session using `sessionStorage`.

If the same visitor refreshes the page, they should not be counted again during that session.

## Can I count every page load instead?

Yes.

Set:

```js
const COUNT_ONCE_PER_SESSION = false;
```

## Can I change the number of digits?

Yes.

Set:

```js
const DIGITS = 6;
```

Example:

```text
000042
```

## Does this track people?

No.

It only increments a number.

It does not collect names, emails, IP addresses, locations, or analytics details.

## Can users fake visits?

Yes, technically.

Any public client-side counter can be manipulated. This is for fun and lightweight display, not fraud-proof analytics.

## Does it work on WordPress.com?

It depends on your plan and whether custom scripts are allowed.

If scripts are stripped, use a compatible custom HTML/snippet plugin or a self-hosted WordPress install.

## Can I have multiple counters?

Yes.

Use different paths:

```js
const COUNTER_PATH = "homepage/count";
```

and

```js
const COUNTER_PATH = "aboutPage/count";
```

## Can I reset the counter?

Yes.

In Firebase Realtime Database, set the count value manually:

```json
{
  "visitorCounter": {
    "count": 0
  }
}
```
