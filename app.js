import express from 'express';
import axios from 'axios';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index.ejs', { result: null });
});

app.post('/', async (req, res) => {
  const city = req.body.city;
  if (!city) {
    return res.render('index.ejs', { result: 'City is required' });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    return res.render('index.ejs', { result: 'API key not configured. Please set OPENWEATHER_API_KEY environment variable.' });
  }

  try {
    // Get coordinates for the city
    const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`;
    const geoResponse = await axios.get(geoUrl);
    if (geoResponse.data.length === 0) {
      return res.render('index.ejs', { result: 'City not found' });
    }
    const { lat, lon } = geoResponse.data[0];

    // Get 5-day weather forecast
    const forecastUrl = `http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const forecastResponse = await axios.get(forecastUrl);
    const list = forecastResponse.data.list;

    // Calculate tomorrow's date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    // Filter forecasts for tomorrow
    const tomorrowForecasts = list.filter(item => item.dt_txt.startsWith(tomorrowStr));

    // Check if any forecast has rain (weather ID 200-531)
    const willRain = tomorrowForecasts.some(item => {
      const weatherId = item.weather[0].id;
      return weatherId >= 200 && weatherId <= 531;
    });

    const result = `${willRain ? '🌧️' : ''} In ${geoResponse.data[0].name}, it ${willRain ? 'will' : 'will not'} rain tomorrow. ${willRain ? '🌧️' : ''}`;
    res.render('index.ejs', { result });
  } catch (error) {
    console.error(error);
    res.render('index.ejs', { result: 'Failed to fetch weather data' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});