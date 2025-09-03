import React from 'react'
import './Card.css'

function Card({ weatherData }) {

    if(!weatherData) {
        return(
            <>
                <span id='message'>ENTER A CITY IN THE SEARCH BOX</span>
                <div className='card-container'></div>
            </>
        );
    }

    function getCurrentTime() {
        const currentTime = new Date();
        const date = String(currentTime.getDate()).padStart(2, '0');
        const month = String(currentTime.getMonth() + 1).padStart(2, '0');
        const year = currentTime.getFullYear();
        const hour = String(currentTime.getHours()).padStart(2, '0');
        const minutes = String(currentTime.getMinutes()).padStart(2, '0');
        return `${date}/${month}/${year} ${hour}:${minutes}`;
    }

    function getImage(icon) {
        return `https://openweathermap.org/img/wn/${icon}@2x.png`;
    }

    const convertTemp = (weatherData.main.temp - 273.15).toFixed(1);
    const coordinate = `Lon : ${weatherData.coord.lon} / Lat : ${weatherData.coord.lat}`;

    return(
        <>
            <div className='card-container'>
                <span id='city'>{`${weatherData.name}, ${weatherData.sys.country}`}</span>
                <span id='time'>{getCurrentTime()}</span>
                <span id='coordinate'>{coordinate}</span>
                <img src={getImage(weatherData.weather[0].icon)} alt={`${weatherData.weather[0].description} image`} id='image'/>
                <span id='temperature'>{`${convertTemp}°C`}</span>
                <span id='humidity'>{`Humidity : ${weatherData.main.humidity}%`}</span>
                <span id='main'>{weatherData.weather[0].main}</span>
                <span id='description'>{weatherData.weather[0].description}</span>
            </div>
        </>
    );
}

export default Card