# Weather Rain Checker

A simple Node.js Express web app using EJS templating that checks if it will rain tomorrow in a user-specified location using the OpenWeatherMap API.

## Technologies Used

- **Backend**: Node.js with Express.js
- **Frontend**: EJS templating, Bootstrap 5, jQuery
- **Styling**: Custom CSS with Bootstrap integration
- **API**: OpenWeatherMap API

## Project Structure

```
├── app.js                # Main application file
├── package.json          # Node.js dependencies and scripts
├── .env                  # Environment variables (not included in repo)
├── public/
│   ├── images/           # Any images used in the app
│   └── styles/
│       └── main.css      # Custom styles
└── views/
    ├── index.ejs         # Main page template
    └── partials/
        ├── header.ejs    # Navigation bar and HTML header
        └── footer.ejs    # Footer and scripts
```

## Setup

1. Clone or download this repository.
2. Install dependencies: `npm install`
3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
4. Create a `.env` file in the root directory and add your API key:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```
5. Run the app: `npm start`, `node app.js`, or `nodemon app.js`
6. Open your browser to `http://localhost:3000`

## Usage

- Enter a city name in the input field.
- Click "Check" to see if it will rain tomorrow in that city.

## API

The app uses the OpenWeatherMap 5-day forecast API to check for rain conditions (weather IDs 200-531) in the forecasts for the next day.