# Weather App (Vanilla JS)

A simple, responsive Weather App built with HTML, CSS, and JavaScript.

## Features

- Search weather by city name
- Fetch real-time weather data from OpenWeatherMap API
- Shows:
  - City name
  - Temperature
  - Weather condition
  - Weather icon
  - Humidity
  - Wind speed
- Loading and error states
- Responsive UI (mobile + desktop)
- Bonus:
  - Auto-detect user location (Geolocation API)
  - Toggle between Celsius and Fahrenheit
  - Background changes based on weather

## Project Structure

- `index.html` - App layout
- `style.css` - Styling and responsiveness
- `script.js` - API calls, state, and UI updates

## Setup

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Open `script.js`.
3. Replace this line:

```js
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
```

with your real API key:

```js
const API_KEY = "your_actual_api_key_here";
```

## Run the App

Open `index.html` in your browser.

## Notes

- If geolocation is blocked, use city search manually.
- Wind speed unit changes with temperature unit:
  - Metric: `m/s`
  - Imperial: `mph`
