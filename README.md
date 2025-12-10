# 🌤️ Weather App

A beautiful and responsive weather application built with React and Vite that provides real-time weather information for any location worldwide.

## ✨ Features

- **Real-time Weather Data** - Fetches current weather information from OpenWeatherMap API
- **Location Search** - Search weather for any city worldwide
- **Default Location** - Displays weather for Bandar Sunway on app load
- **Dynamic Weather Icons** - Beautiful icons that change based on weather conditions (sunny, cloudy, rainy, snowy)
- **Dynamic Backgrounds** - Gradient backgrounds that automatically change based on current weather
- **Comprehensive Weather Details** - Shows temperature, humidity, wind speed, and weather description
- **Current Date Display** - Displays the current date in a formatted manner (e.g., "Wed, 11 Dec")
- **Loading States** - Shows a loading animation while fetching weather data
- **Error Handling** - Displays friendly error message when location is not found
- **Keyboard Support** - Press Enter to quickly search for a location
- **Responsive Design** - Works seamlessly on different screen sizes

## 🛠️ Tech Stack

- **Frontend Framework** - React 18
- **Build Tool** - Vite
- **Weather API** - OpenWeatherMap
- **Styling** - CSS3 with Gradients
- **Icons** - Font Awesome

## 📁 Project Structure

```
weather-app/
├── src/
│   ├── Components/
│   │   ├── WeatherApp.jsx      # Main weather component with all functionality
│   │   └── WeatherApp.css      # Component styles and animations
│   ├── assets/
│   │   └── images/             # Weather condition images and loading animation
│   ├── App.jsx                 # Root application component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles
├── public/                     # Static assets directory
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint rules
└── .env                        # Environment variables (API key)
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd weather-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file in the project root:**
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

4. **Get your free API key:**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key from your account settings

## 📝 Running the Application

**Start development server:**
```bash
npm run dev
```
The app will be available at `http://localhost:5173` (or another port if 5173 is in use)

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

**Run ESLint:**
```bash
npm run lint
```

## 📖 How to Use

1. **On app load** - The weather for Bandar Sunway is automatically displayed
2. **Search a location** - Type a city name in the search bar and press Enter or click the search icon
3. **View weather details** - The app displays:
   - Current temperature with weather description
   - Humidity percentage
   - Wind speed
   - Current date and day
4. **Dynamic theme** - The background color changes based on weather conditions

## 🌈 Weather Conditions & Themes

| Condition | Gradient | Icon |
|-----------|----------|------|
| Clear | Warm Yellow/Orange | ☀️ |
| Clouds | Cool Cyan | ☁️ |
| Rain | Light Blue | 🌧️ |
| Snow | Icy White | ❄️ |
| Haze | Cool Cyan | 🌫️ |
| Mist | Cool Cyan | 🌫️ |

## 🔌 API Integration

The app uses the OpenWeatherMap API endpoint:
```
http://api.openweathermap.org/data/2.5/weather
```

**Query Parameters:**
- `q` - City name to search
- `units=metric` - Temperature in Celsius
- `APPID` - Your API key from environment variable

**API Response includes:**
- Temperature and "feels like" temperature
- Humidity and atmospheric pressure
- Wind speed and direction
- Weather description and icon code
- Sunrise and sunset times
- And more...

## 🎨 Styling Details

- **Color Scheme** - Dynamic gradients that adapt to weather conditions
- **Typography** - Clean, readable fonts with proper hierarchy
- **Spacing** - Consistent padding and margins throughout
- **Shadows** - Subtle shadows for depth and visual separation
- **Animations** - Loading spinner animation for better UX

## 🌐 Browser Compatibility

- Chrome/Edge (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Any modern browser supporting ES6 and Fetch API

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available for educational and personal use.
