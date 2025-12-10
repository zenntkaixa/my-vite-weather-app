import sunny from '../assets/images/sunny.png';
import cloudy from '../assets/images/cloudy.png';
import rainy from '../assets/images/rainy.png';
import snowy from '../assets/images/snowy.png';
import loadingGif from '../assets/images/loading.gif';
import { useEffect, useState } from 'react';

/**
 * WeatherApp Component
 * 
 * Main weather application component that displays real-time weather information.
 * Features include:
 * - Default location weather display (Bandar Sunway)
 * - Location search functionality
 * - Dynamic backgrounds based on weather conditions
 * - Current date display
 * - Weather details (temperature, humidity, wind speed)
 * - Loading and error states
 * 
 * @component
 * @returns {React.ReactElement} Weather app UI
 */
const WeatherApp = () => {
    // State for weather data from API response
    const [data, setData] = useState({});
    
    // State for user input in search bar
    const [location, setLocation] = useState('');
    
    // State for loading indicator during API calls
    const [loading, setLoading] = useState(false);
    
    // OpenWeatherMap API configuration
    const api_key = import.meta.env.VITE_WEATHER_API_KEY;
    const units   = 'metric'; // Temperature in Celsius // Temperature in Celsius

    /**
     * Fetch default weather on component mount
     * Displays weather for Bandar Sunway as the default location
     */
    useEffect(() => {
        const fetchDefaultWeather = async () => {
            setLoading(true);
            const defaultLocation = "Bandar Sunway";
            const defaultUrl = `http://api.openweathermap.org/data/2.5/weather?q=${defaultLocation}&units=${units}&APPID=${api_key}`;
            const res = await fetch(defaultUrl);
            const defaultData = await res.json();
            setData(defaultData);
            setLoading(false);
        };

        fetchDefaultWeather();
    }, []);
    
    /**
     * Handle input change in search bar
     * Updates location state as user types
     * @param {React.ChangeEvent<HTMLInputElement>} e - Change event from input
     */
    const handleInputChange = (e) => {
        setLocation(e.target.value);
    }

    /**
     * Search weather for a given location
     * Fetches weather data from OpenWeatherMap API
     * Handles both successful responses and error cases (location not found)
     * Clears the search input on successful search
     */
    const search = async () => {
        if (location.trim() !== "") {
            const url = `http://api.openweathermap.org/data/2.5/weather?q=${location}&units=${units}&APPID=${api_key}`;
            const res = await fetch(url);
            const searchData = await res.json();
            
            // Check if API returned a successful response (cod 200)
            if (searchData.cod !== 200) {
                setData({notFound: true});
            } else {
                setData(searchData);
                setLocation(''); // Clear search bar after successful search
            }

            setLoading(false);
        }
    }

    /**
     * Handle Enter key press in search bar
     * Triggers weather search when user presses Enter
     * @param {React.KeyboardEvent<HTMLInputElement>} e - Keyboard event
     */
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            search();
        }
    }

    /**
     * Map weather conditions to corresponding weather icons
     * Maps OpenWeatherMap weather main types to local image assets
     */
    const weatherImages = {
        Clear: sunny,
        Clouds: cloudy,
        Rain: rainy,
        Snow: snowy,
        Haze: cloudy,
        Mist: cloudy
    }

    // Get the appropriate weather image based on current weather condition
    const weatherImage = data.weather ? weatherImages[data.weather[0].main] : null;

    /**
     * Map weather conditions to gradient backgrounds
     * Dynamically changes the app's color scheme based on weather
     */
    const backgroundImages = {
        Clear: 'linear-gradient(to right, #f3b07c, #fcd283)',      // Warm yellow/orange
        Clouds: 'linear-gradient(to right, #57d6d4, #71eeec)',    // Cool cyan
        Rain: 'linear-gradient(to right, #5bc8fb, #80eaff)',      // Light blue
        Snow: 'linear-gradient(to right, #aff2ff, #fff)',         // Icy white
        Haze: 'linear-gradient(to right, #57d6d4, #71eeec)',      // Cool cyan
        Mist: 'linear-gradient(to right, #57d6d4, #71eeec)',      // Cool cyan
    }

    // Get background gradient for current weather, default to sunny gradient
    const backgroundImage = data.weather ? backgroundImages[data.weather[0].main] : 'linear-gradient(to right, #f3b07c, #fcd283)';

    /**
     * Format current date for display
     * Format: "Mon, 11 Dec"
     */
    const currentDate = new Date();
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const dayOfWeek = daysOfWeek[currentDate.getDay()];
    const month     = months[currentDate.getMonth()];
    const dayOfMonth = currentDate.getDate();
    const formattedDate = `${dayOfWeek}, ${dayOfMonth} ${month}`;

    /**
     * Render the weather app UI
     * - Container with dynamic background
     * - Search section with location and search bar
     * - Weather display (temperature, weather type, date)
     * - Weather data (humidity, wind speed)
     * - Loading and error states
     */
    return (
        <div className="container" style={{ backgroundImage }}>
            <div className="weather-app" 
                style={{ backgroundImage: backgroundImage && backgroundImage.replace ? backgroundImage.replace('to right', 'to top') : null }}>
                <div className="search">
                    <div className="search-top">
                        <i className="fa-solid fa-location-dot"></i>
                        <div className="location">{data.name}</div>
                    </div>
                    <div className="search-bar">
                        <input 
                            type="text" 
                            placeholder="Enter Location" 
                            value={location} 
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                        />
                        <i className="fa-solid fa-magnifying-glass" onClick={search}></i>
                    </div>
                </div>

                {loading ? (<img className='loader' src={loadingGif} alt='loading'></img>) 
                    : data.notFound ? 
                    (<div className="not-found">Not Found 😢</div>) : 
                    <>    
                        <div className="weather">
                            <img src={weatherImage} alt="sunny" />
                            <div className="weather-type">{data.weather ? data.weather[0].main : null}</div>
                            <div className="temp">{data.main ? `${Math.floor(data.main.temp)}°` : null}</div>
                        </div>
                        <div className="weather-date">
                            <p>{formattedDate}</p>
                        </div>
                        <div className="weather-data">
                            <div className="humidity">
                                <div className="data-name">Humidity</div>
                                <i className="fa-solid fa-droplet"></i>
                                <div className="data">{data.main ? (data.main.humidity) : null}%</div>
                            </div>
                            <div className="wind">
                                <div className="data-name">Wind</div>
                                <i className="fa-solid fa-wind"></i>
                                <div className="data">{data.main ? data.wind.speed : null} km/h</div>
                            </div>
                        </div>
                    </>
                }
            </div>
        </div>
    )
}

export default WeatherApp