const form = document.getElementById("searchForm");
const message = document.getElementById("message");
const weatherSection = document.getElementById("weather");

const cityNameEl = document.getElementById("cityName");
const countryEl = document.getElementById("country");
const tempEl = document.getElementById("temp");
const descriptionEl = document.getElementById("description");
const iconEl = document.getElementById("icon");
const feelsLikeEl = document.getElementById("feelsLike");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

const showMessage = (text, isError = false) => {
  message.textContent = text;
  message.style.color = isError ? "#ff6b6b" : "rgba(255, 255, 255, 0.85)";
};

const formatWind = (speed) => `${Math.round(speed)} km/h`;

const weatherCodeMap = {
  0: { text: "Clear", icon: "☀️" },
  1: { text: "Mainly clear", icon: "🌤" },
  2: { text: "Partly cloudy", icon: "⛅" },
  3: { text: "Overcast", icon: "☁️" },
  45: { text: "Fog", icon: "🌫️" },
  48: { text: "Depositing rime fog", icon: "🌫️" },
  51: { text: "Light drizzle", icon: "🌧️" },
  53: { text: "Moderate drizzle", icon: "🌧️" },
  55: { text: "Dense drizzle", icon: "🌧️" },
  56: { text: "Freezing drizzle", icon: "🌧️" },
  57: { text: "Freezing drizzle", icon: "🌧️" },
  61: { text: "Slight rain", icon: "🌦️" },
  63: { text: "Moderate rain", icon: "🌧️" },
  65: { text: "Heavy rain", icon: "🌧️" },
  66: { text: "Freezing rain", icon: "🌧️" },
  67: { text: "Freezing rain", icon: "🌧️" },
  71: { text: "Slight snow", icon: "❄️" },
  73: { text: "Moderate snow", icon: "❄️" },
  75: { text: "Heavy snow", icon: "❄️" },
  77: { text: "Snow grains", icon: "❄️" },
  80: { text: "Rain showers", icon: "🌦️" },
  81: { text: "Rain showers", icon: "🌦️" },
  82: { text: "Violent rain showers", icon: "🌧️" },
  85: { text: "Snow showers", icon: "🌨️" },
  86: { text: "Heavy snow showers", icon: "🌨️" },
  95: { text: "Thunderstorm", icon: "⛈️" },
  96: { text: "Thunderstorm with hail", icon: "⛈️" },
  99: { text: "Thunderstorm with hail", icon: "⛈️" },
};

const makeEmojiIcon = (emoji) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="60" font-size="68" text-anchor="middle">${emoji}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const displayWeather = ({ city, country, temperature, weathercode, windspeed }) => {
  const { text, icon } = weatherCodeMap[weathercode] ?? {
    text: "Unknown",
    icon: "❓",
  };

  cityNameEl.textContent = city;
  countryEl.textContent = country || "";
  tempEl.textContent = Math.round(temperature);
  descriptionEl.textContent = text;
  feelsLikeEl.textContent = "—";
  humidityEl.textContent = "—";
  windEl.textContent = formatWind(windspeed);

  iconEl.src = makeEmojiIcon(icon);
  iconEl.alt = text;

  weatherSection.hidden = false;
  showMessage("");
};

const fetchWeather = async (city) => {
  showMessage("Loading…");

  try {
    const geocodeResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        city
      )}&count=1`
    );

    if (!geocodeResponse.ok) {
      throw new Error("Unable to locate the city. Please try again.");
    }

    const geocodeData = await geocodeResponse.json();
    const place = geocodeData.results?.[0];

    if (!place) {
      throw new Error("City not found. Try another city name.");
    }

    const { name, country, latitude, longitude } = place;

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
    );

    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather. Please try again.");
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.current_weather) {
      throw new Error("Weather data unavailable for this location.");
    }

    displayWeather({
      city: name,
      country,
      temperature: weatherData.current_weather.temperature,
      weathercode: weatherData.current_weather.weathercode,
      windspeed: weatherData.current_weather.windspeed,
    });
  } catch (error) {
    weatherSection.hidden = true;
    showMessage(error.message, true);
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    showMessage("Enter a city name to see the weather.");
    return;
  }

  fetchWeather(city);
});

// Optional: load default city on page load
// fetchWeather("New York");
