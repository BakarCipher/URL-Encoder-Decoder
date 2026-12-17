# BAKAR_CIPHER // URL Encoder & Decoder

A browser-based tool for percent-encoding text and URL components and decoding percent-encoded input. Conversion happens locally in the browser.

## Features

- Encode and decode using JavaScript's `encodeURIComponent()` and `decodeURIComponent()`.
- Convert as you type with live conversion enabled, or use the **Encode** and **Decode** buttons.
- Show conversion errors in the on-page console and clear the output when decoding fails.
- View character and line counts for both streams, copy the result with feedback, reuse the output as input with **Swap**, or clear the workspace.
- Switch between light and dark themes. The browser remembers the theme preference. The responsive layout stacks the panels on narrow screens, and the dark theme includes a canvas-based digital rain effect.

## Tech stack and architecture

The project uses HTML5, vanilla CSS, and vanilla JavaScript. It requires a browser with JavaScript enabled and has no package dependencies or build step. The page requests Inter and Share Tech Mono from Google Fonts. Conversion works with local assets and fallback fonts if those requests are unavailable.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, controls, inline SVG icons, and script and stylesheet references |
| `style.css` | Responsive layout, theme styles, and interface animations |
| `script.js` | Conversion, UI state, error handling, clipboard actions, and Canvas 2D animation |

## Installation and running locally

Download or clone the repository, then open `index.html` in a modern browser. For a local development server, run the following from the project root with Python 3 installed:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000](http://localhost:8000).

## Configuration and demo access

There are no environment variables, backend services, database setup, authentication, or user roles. The theme preference is the only setting the app explicitly saves in browser local storage. To demo the app, open it locally and use the sample inputs below. No demo account or shared credentials are needed.

## Testing

The project has no automated test suite. Run these checks in a browser:

| Check | Expected result |
| --- | --- |
| Encode `hello world & café` | Output is `hello%20world%20%26%20caf%C3%A9`. |
| Click **Swap** after encoding the sample | The encoded output becomes the input, the app switches to Decode, and the original text appears in the output. |
| Decode `%ZZ` | The error console appears and the output clears. |
| Disable **Live Conversion**, edit the input, then click **Encode** | Editing alone leaves the previous output in place. Clicking **Encode** updates it. |
| Copy a result, paste it into a text editor, then click **Clear All** | The paste matches the output. Both fields clear and their counters reset to zero. |
| Toggle the theme, reload, and resize to a narrow viewport | The theme persists and the panels stack. |

## Limitations

- Encoding an entire URL also escapes structural delimiters such as `:`, `/`, and `?`. Encode individual components when you need to preserve the URL structure.
- Decoding leaves `+` as a literal plus. Form-encoded spaces represented by `+` require separate handling.
- Clipboard access depends on browser permissions and context. If the copy button fails, select and copy the output manually.

## Developer

**Created by BakarCipher**

LinkedIn: [BakarCipher](https://www.linkedin.com/in/bakarcipher/)

© 2026 All Rights Reserved
