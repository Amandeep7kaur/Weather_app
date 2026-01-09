import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWind, faTemperatureLow } from '@fortawesome/free-solid-svg-icons';

const Weather = ({ weatherData }) => {
  const { name, main, wind, weather } = weatherData;
  const weatherCondition = weather[0].main.toLowerCase();

  const weatherImages = {
    clear: 'clear.png',
    clouds: 'clouds.png',
    rain: 'rain.png',
    drizzle: 'drizzle.png',
    thunderstorm: 'thunderstorm.png',
    snow: 'snow.jpg',
    mist: 'moist.png',
    haze: 'haze.png',
    windy: 'windy.png',
  };

  return (
    <div className="weather-display">
      <h2>{name}</h2>
      <img src={`/images/${weatherImages[weatherCondition] || 'default.jpg'}`} alt={weatherCondition} />
      <p>{weather[0].description}</p>
      <p><FontAwesomeIcon icon={faTemperatureLow} />Temperature: {main.temp}°C</p>
      <p><FontAwesomeIcon icon={faWind} />Wind Speed: {wind.speed} m/s</p>
    </div>
  );
};

export default Weather;
