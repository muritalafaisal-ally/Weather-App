    const API_KEY = "9dab03764635183abebbc21afbf30edf";
    const BASE_URL =
  'https://api.openweathermap.org/data/2.5/weather';

const getWeather = async (city) => {
  const response = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}`
  );
  const data = await response.json();

  const {
    name,
    main: { temp },
    weather: [{ description }],
    wind: { speed }
  } = data;

  const celsius = (temp - 273.15).toFixed(1);

  return `Location: ${name}
Temperature: ${celsius}°C
Conditions: ${description}
Wind Speed: ${speed} m/s`;
};

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('search-btn');
  const input = document.getElementById('city-input');
  const results = document.getElementById('results');

  button.addEventListener('click', async () => {
    const city = input.value.trim();
    if (!city) return;
    results.textContent = 'Loading...';
    try {
      const summary = await getWeather(city);
      results.textContent = summary;
    } catch (err) {
      results.textContent = 'City not found.';
    }
  });
});
