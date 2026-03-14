// I need to make a dashboard that consists of a grid of eight mini apps that all will connect to simple APIs, and then create the mini apps and connect them to the APIs.  The APIs will be a get random cat picture app, a get a joke app, a currency exchange rate app, a weather app, a news app, a stock market app, a flight tracker app, and a TMDB top movies app. I will use HTML, CSS, and JavaScript to create the dashboard and the mini apps. I will also use fetch to connect to the APIs and display the data in the mini apps. I will use CSS Grid to create the layout of the dashboard and make it responsive. I will also use some basic styling to make the dashboard visually appealing. Each mini app will have its own section in the grid and will display the data from the APIs in a clear and concise manner. I will also add some error handling to ensure that if the API calls fail, the mini apps will display an appropriate message to the user. Overall, this project will allow me to practice my skills in HTML, CSS, JavaScript, and working with APIs.

// Function to fetch a random cat picture
async function fetchCatPicture() {
    try {
        const response = await fetch('https://api.thecatapi.com/v1/images/search');
        const data = await response.json();
        document.getElementById('cat-picture').src = data[0].url;
    } catch (error) {
        document.getElementById('cat-picture').alt = 'Failed to load cat picture';
    }
}

// Function to fetch a random joke
async function fetchJoke() {
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        document.getElementById('joke').textContent = `${data.setup} - ${data.punchline}`;
    } catch (error) {
        if (error.message.includes('100 request limit')) {
            document.getElementById('joke').textContent = "Whoa - slow down, turbo! There's a 100 joke limit per 15 minutes!";
        } else {
            document.getElementById('joke').textContent = 'Failed to load joke';
        }
    }
}

// Function to fetch weather data
async function fetchWeather() {
    const zip = document.getElementById('zip-code').value;
    if (!zip) {
        document.getElementById('weather').textContent = 'Please enter a zip code';
        return;
    }
    try {
        // First, geocode the zip code to get lat/lon
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${zip}&country=US`);
        const geoData = await geoResponse.json();
        if (!geoData.results || geoData.results.length === 0) {
            document.getElementById('weather').textContent = 'Invalid zip code';
            return;
        }
        const { latitude, longitude, name } = geoData.results[0];

        // Now fetch weather data
        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        const weatherData = await weatherResponse.json();
        const tempC = weatherData.current_weather.temperature;
        const tempF = (tempC * 9/5 + 32).toFixed(1);
        const weatherCode = weatherData.current_weather.weathercode;
        const description = getWeatherDescription(weatherCode);

        document.getElementById('weather').textContent = `Weather in ${name}: ${description}, Temp: ${tempF}°F`;
    } catch (error) {
        document.getElementById('weather').textContent = 'Failed to load weather data';
    }
}

// Helper function to get weather description from weathercode
function getWeatherDescription(code) {
    const descriptions = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        56: 'Light freezing drizzle',
        57: 'Dense freezing drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        66: 'Light freezing rain',
        67: 'Heavy freezing rain',
        71: 'Slight snow fall',
        73: 'Moderate snow fall',
        75: 'Heavy snow fall',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail'
    };
    return descriptions[code] || 'Unknown weather';
}

// Function to fetch currency exchange rates
async function fetchExchangeRates() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        document.getElementById('exchange-rates').textContent = `1 USD = ${data.rates.EUR} EUR, ${data.rates.GBP} GBP`;
    } catch (error) {
        document.getElementById('exchange-rates').textContent = 'Failed to load exchange rates';
    }
}

// Function to fetch TMDB top movies
async function fetchTopMovies() {
    try {
        const response = await fetch('https://api.themoviedb.org/3/movie/top_rated?api_key=1c7a1fa0a619bb05c19fd172e4a2a9bd');
        const data = await response.json();
        document.getElementById('top-movies').textContent = `Top Movie: ${data.results[0].title}`;
    } catch (error) {
        document.getElementById('top-movies').textContent = 'Failed to load top movies';
    }
}

// Function to fetch news headlines
async function fetchNews() {
    try {
        const response = await fetch('https://newsapi.org/v2/top-headlines?country=us&apiKey=ADD_API_KEY');
        const data = await response.json();
        document.getElementById('news').textContent = `Top headline: ${data.articles[0].title}`;
    } catch (error) {
        document.getElementById('news').textContent = 'Failed to load news';
    }
}

// Function to fetch stock market data
async function fetchStockMarket() {
    try {
        const response = await fetch('https://finnhub.io/api/v1/stock/quote?symbol=AAPL&token=ADD_API_KEY');
        const data = await response.json();
        document.getElementById('stock-market').textContent = `AAPL: $${data.c}`;
    } catch (error) {
        document.getElementById('stock-market').textContent = 'Failed to load stock market data';
    }
}

// Function to fetch flight tracker data
async function fetchFlightTracker() {
    try {
        const response = await fetch('https://aviationstack.com/api/v1/flights?access_key=ADD_API_KEY');
        const data = await response.json();
        document.getElementById('flight-tracker').textContent = `Flight: ${data.data[0].flight.iata}`;
    } catch (error) {
        document.getElementById('flight-tracker').textContent = 'Failed to load flight tracker data';
    }
}

// Call all functions to fetch data when the page loads
window.onload = function() {
    fetchCatPicture();
    fetchJoke();
    // fetchWeather() not included because it requires user input
    fetchExchangeRates();
    fetchTopMovies();
    fetchNews();
    fetchStockMarket();
    fetchFlightTracker();
};