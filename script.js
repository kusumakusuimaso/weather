/**
 * SkyCast - Modern Weather App
 * Handles weather data fetching, geolocation, and UI updates.
 */

// --- Configuration ---
// IMPORTANT: Replace with your own OpenWeatherMap API key
// Get one for free at: https://openweathermap.org/api
const API_KEY = 'YOUR_API_KEY_HERE'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// --- State Management ---
let currentUnit = 'metric'; // 'metric' for Celsius, 'imperial' for Fahrenheit
let weatherData = null;

// --- DOM Elements ---
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const geoBtn = document.getElementById('geo-btn');
const unitToggle = document.getElementById('unit-toggle');
const weatherContent = document.getElementById('weather-content');
const loadingSpinner = document.getElementById('loading');
const errorContainer = document.getElementById('error-container');

// UI Update Elements
const cityNameEl = document.getElementById('city-name');
const dateEl = document.getElementById('current-date');
const weatherIconEl = document.getElementById('weather-icon');
const tempValueEl = document.getElementById('temp-value');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateDate();
    // Try to auto-detect location on load
    getLocation();
});

// --- Event Listeners ---
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) fetchWeatherByCity(city);
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) fetchWeatherByCity(city);
    }
});

geoBtn.addEventListener('click', getLocation);

unitToggle.addEventListener('click', () => {
    currentUnit = currentUnit === 'metric' ? 'imperial' : 'metric';
    unitToggle.textContent = currentUnit === 'metric' ? '°C' : '°F';
    
    // If we already have data, re-fetch or recalculate (re-fetching is easier for accurate wind units too)
    if (weatherData) {
        if (cityInput.value) {
            fetchWeatherByCity(cityInput.value);
        } else if (weatherData.name) {
            fetchWeatherByCity(weatherData.name);
        }
    }
});

// --- Core Functions ---

/**
 * Fetch weather by city name
 */
async function fetchWeatherByCity(city) {
    showLoading();
    try {
        const response = await fetch(`${BASE_URL}?q=${city}&units=${currentUnit}&appid=${API_KEY}`);
        const data = await response.json();
        
        if (response.ok) {
            weatherData = data;
            updateUI(data);
        } else {
            showError(data.message || 'City not found');
        }
    } catch (error) {
        showError('Network error. Please check your connection.');
    }
}

/**
 * Fetch weather by coordinates
 */
async function fetchWeatherByCoords(lat, lon) {
    showLoading();
    try {
        const response = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}&units=${currentUnit}&appid=${API_KEY}`);
        const data = await response.json();
        
        if (response.ok) {
            weatherData = data;
            updateUI(data);
        } else {
            showError('Unable to fetch weather for your location.');
        }
    } catch (error) {
        showError('Network error.');
    }
}

/**
 * Get user's current location
 */
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByCoords(latitude, longitude);
            },
            (error) => {
                console.warn('Geolocation error:', error.message);
                // Default to a major city if geolocation fails
                fetchWeatherByCity('London');
            }
        );
    } else {
        fetchWeatherByCity('London');
    }
}

/**
 * Update the UI with fetched data
 */
function updateUI(data) {
    hideLoading();
    
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    tempValueEl.textContent = Math.round(data.main.temp);
    conditionEl.textContent = data.weather[0].description;
    humidityEl.textContent = `${data.main.humidity}%`;
    
    // Wind speed unit depends on system
    const windUnit = currentUnit === 'metric' ? 'm/s' : 'mph';
    windSpeedEl.textContent = `${data.wind.speed} ${windUnit}`;
    
    // Weather Icon
    const iconCode = data.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    
    // Update Background based on condition
    updateBackground(data.weather[0].main);
    
    // Trigger fade-in animation
    weatherContent.classList.remove('fade-in');
    void weatherContent.offsetWidth; // Trigger reflow
    weatherContent.classList.add('fade-in');
}

/**
 * Change background based on weather condition
 */
function updateBackground(condition) {
    const body = document.body;
    body.className = ''; // Reset classes
    body.style.color = '#fff'; // Reset text color for non-snow themes
    
    switch (condition.toLowerCase()) {
        case 'clear':
            body.style.background = 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)';
            break;
        case 'clouds':
            body.style.background = 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)';
            break;
        case 'rain':
        case 'drizzle':
        case 'thunderstorm':
            body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            break;
        case 'snow':
            body.style.background = 'linear-gradient(135deg, #e6e9f0 0%, #eef1f5 100%)';
            body.style.color = '#333'; // Darker text for light background
            break;
        default:
            body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
}

/**
 * Utility: Show current date
 */
function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    dateEl.textContent = now.toLocaleDateString('en-US', options);
}

// --- UI State Helpers ---

function showLoading() {
    loadingSpinner.style.display = 'block';
    weatherContent.style.display = 'none';
    errorContainer.style.display = 'none';
}

function hideLoading() {
    loadingSpinner.style.display = 'none';
    weatherContent.style.display = 'block';
}

function showError(message) {
    loadingSpinner.style.display = 'none';
    weatherContent.style.display = 'none';
    errorContainer.style.display = 'block';
    errorContainer.textContent = message;
}
