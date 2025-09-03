import SearchBox from './SearchBox'
import Card from './Card'
import './Weather.css'
import { ApiKey } from '../Config/Key'
import React, { useState, useEffect } from 'react'

function Weather() {

    const [data, setData] = useState(null);
    const [city, setCity] = useState('');

    useEffect(() => {
        if(!city) {
            return;
        }
        fetchData(city);
    }, [city]);

    const fetchData = async (cityName) => {
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${ApiKey}`);
            
            if(!response.ok) {
                throw new Error('Network response was not ok!');
            }

            const result = await response.json();
            setData(result);
            console.log(result);
        } catch(error) {
            console.error(error);
        }
    };

    const handleCityChange = (city) => {
        setCity(city);
        console.log(`Fetching data from : ${city}`);
    }

    return(
        <>
            <div className='main-container'>
                <SearchBox onValueChange={handleCityChange}></SearchBox>
                <Card weatherData={data}></Card>
            </div>
        </>
    );
}

export default Weather