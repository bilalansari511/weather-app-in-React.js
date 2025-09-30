import React, { useState } from 'react';
import axios from 'axios';

function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };

  const fetchWeather = async () => {
    const API_KEY = '4e8e1364ebed1b125025d0a53a55ed14';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
      const response = await axios.get(url);
      setWeather(response);
    } catch (error) {
      console.log("Error fetching weather data", error);
      setWeather(null);
    }
  };

  const handleClick = () => {
    fetchWeather();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-gradient-x">
      <h1 className="mb-6 text-4xl font-extrabold tracking-wider text-white drop-shadow-lg">
        🌤️ Weather App
      </h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter your city"
          value={city}
          onChange={handleCityChange}
          className="px-5 py-3 text-lg text-gray-800 placeholder-gray-500 shadow-lg bg-white/80 rounded-xl backdrop-blur-md focus:outline-none focus:ring-4 focus:ring-yellow-300"
        />
        <button
          onClick={handleClick}
          className="px-6 py-3 text-lg font-semibold text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl hover:scale-105 hover:from-orange-400 hover:to-yellow-500 active:scale-95"
        >
          Get Weather
        </button>
      </div>

      {weather && (
        <div className="p-6 text-center transition-all transform border shadow-xl bg-white/20 rounded-2xl backdrop-blur-lg border-white/30 w-80 hover:scale-105">
          <h3 className="mb-2 text-2xl font-bold text-white drop-shadow">
            {weather.data.name}
          </h3>
          <p className="mb-1 text-xl font-semibold text-yellow-200">
            🌡️ Temp: {weather.data.main.temp}°C
          </p>
          <p className="text-lg text-white/80">
            Feels like: {weather.data.main.feels_like}°C
          </p>
        </div>
      )}
    </div>
  );
}

export default Weather;
