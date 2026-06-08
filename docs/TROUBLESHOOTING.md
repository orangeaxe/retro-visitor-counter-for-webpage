# Troubleshooting

## Counter stays at 00000

Possible causes:

- Firebase config placeholders were not replaced
- Realtime Database is not enabled
- Database URL is missing or incorrect
- Firebase rules are blocking reads
- Browser console has a JavaScript error

Check your browser developer console.

## Permission denied

Your Firebase database rules are blocking access.

Confirm the rules from:

```text
firebase/database.rules.json
```

were published.

## Counter does not increment

Possible causes:

- `COUNT_ONCE_PER_SESSION` is enabled and you already counted in this tab/session
- Firebase write rules are blocking updates
- Database path is wrong

Try opening the page in a private window.

## WordPress removes the script

Some WordPress setups strip JavaScript.

Try:

- Custom HTML block
- A snippet plugin
- A self-hosted WordPress install
- Theme/plugin enqueue method

## Numbers are too small

Adjust CSS:

```css
font-size: clamp(2rem, 8vw, 5rem);
```

## Digits are too close together

Adjust CSS:

```css
letter-spacing: 0.12em;
```

## Firebase costs

For small sites, this should usually stay within free-tier usage, but always check Firebase pricing and usage limits for your own account.
