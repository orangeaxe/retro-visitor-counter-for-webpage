# WordPress Setup

## Option 1: Custom HTML Block

1. Edit the page where you want the counter.
2. Add a **Custom HTML** block.
3. Paste the contents of:

```text
snippets/wordpress-visitor-counter.txt
```

4. Replace the Firebase config placeholders.
5. Save the page.

## Option 2: HTML Plugin

If WordPress strips scripts from your page, use a plugin that allows custom HTML/JavaScript snippets.

Common cases where this may be required:

- WordPress.com restrictions
- Security plugins
- Block editor limitations
- Themes that sanitize script tags

## Where to Put It

You can place the counter:

- Footer
- Sidebar
- About page
- Landing page
- Retro homepage section

## Styling

The snippet includes inline CSS so it works from one pasted block.

For a cleaner project setup, use:

```text
counter.css
counter.js
```

and enqueue them from your theme or plugin.
