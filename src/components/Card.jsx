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

    const convertTemp = (weatherData.main.temp - 273.15).toFixed(1);

    return(
        <>
            <div className='card-container'>
                <span id='city'>{weatherData.name}</span>
                <br/>
                <span id='temperature'>{`${convertTemp}°C`}</span>
                <span id='humidity'>{`Humidity : ${weatherData.main.humidity}%`}</span>
                <span id='main'>{weatherData.weather[0].main}</span>
                <span id='description'>{weatherData.weather[0].description}</span>
            </div>
        </>
    );
}

export default Card