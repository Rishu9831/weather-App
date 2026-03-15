# Simple Weather App

A small single-page weather app built with **HTML**, **CSS**, and **JavaScript**.

## ✅ Features

- Search weather by city name
- Displays:
  - Temperature (°C)
  - Weather description
  - Weather icon
  - Feels like temperature
  - Humidity
  - Wind speed
- Uses **OpenWeatherMap** API

## 🚀 Getting Started

1. **Get an API key** from OpenWeatherMap:
   - https://openweathermap.org/api
   - Create a (free) account and copy the API key.

2. Open `app.js` and replace:

```js
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
```

with your API key.

3. Open `index.html` in your browser.

## 🧩 Project Structure

- `index.html` — UI layout
- `styles.css` — app styles
- `app.js` — fetches weather data and updates the UI

## 💡 Notes

- The app uses the OpenWeatherMap current weather endpoint.
- If you want to fetch weather automatically on load, uncomment the last line in `app.js`.
