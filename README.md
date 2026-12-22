# Unit Converter

A simple web application to convert between different units of measurement across **Length**, **Weight**, and **Temperature**.

Project URL: https://roadmap.sh/projects/unit-converter

## Requirements

- Build a simple web app with separate sections/pages for **Length**, **Weight**, and **Temperature**.
- Allow the user to:
  - Input a value to convert
  - Select the unit to convert **from**
  - Select the unit to convert **to**
  - Submit and view the converted result (with a **Reset** button to convert another value)
- No database required.

### Supported Units

- **Length**: millimeter (`mm`), centimeter (`cm`), meter (`m`), kilometer (`km`), inch (`in`), foot (`ft`), yard (`yd`), mile (`mi`)
- **Weight**: milligram (`mg`), gram (`g`), kilogram (`kg`), ounce (`oz`), pound (`lb`)
- **Temperature**: Celsius (`°C`), Fahrenheit (`°F`), Kelvin (`K`)

## Architecture (JavaScript + Express)

Minimal setup with Express serving static HTML, CSS, and JS files from a `public/` directory:

```text
Unit-Converter/
├── public/
│   ├── index.html          # Length converter (default)
│   ├── weight.html         # Weight converter
│   ├── temperature.html    # Temperature converter
│   ├── styles.css          # Shared styles
│   └── app.js              # Client-side form handling & conversion/API calls
├── server.js               # Express server serving public/ and conversion endpoints
├── package.json
└── README.md
```

## How to Run

1. Initialize and install Express:

```bash
npm init -y
npm install express
```

2. Start the server:

```bash
node server.js
```

3. Open `http://localhost:3000` in your browser.
