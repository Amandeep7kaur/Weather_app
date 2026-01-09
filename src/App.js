import React, { useState } from 'react';
import axios from 'axios';
import SearchBar from './SearchBar';
import Weather from './Weather';
import './App.css';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const fetchWeather = async (city) => {
    const apiKey = 'f9f2e314b7d4c5819cdb4927d2cd8945'; // Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(url);
      console.log(response.data); // Log the response data
      setWeatherData(response.data);
      setError('');
    } catch (err) {
      console.error(err); // Log the error
      setError('You entered a wrong city or country name.');
      setWeatherData(null);
    }
  };

  return (
    <div className="app">
      <SearchBar fetchWeather={fetchWeather} />
      {error && <div className="error">{error}</div>}
      {weatherData && <Weather weatherData={weatherData} />}
    </div>
  );
};

export default App;
