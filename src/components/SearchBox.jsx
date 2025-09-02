import React, { useState } from 'react'
import Weather from './Weather'
import './SearchBox.css'
import SearchIcon from '../assets/search_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg'

function SearchBox({ onValueChange }) {

    const [input, setInput] = useState('');

    const handleChange = (event) => {
        setInput(event.target.value);
    }

    const handleSearch = () => {
        if(input !== '') {
            onValueChange(input.trim().toLowerCase());
        }
    }

    const handleKeyPress = (event) => {
        if(event.key === 'Enter') {
            handleSearch();
        }
    }

    return(
        <>
            <div className='container'>
                <input type='text' value={input} maxLength={50} placeholder='Enter city name' onChange={handleChange} onKeyDown={handleKeyPress}/>
                <button onClick={handleSearch}><img src={SearchIcon} alt='search icon'></img></button>
            </div>
        </>
    );
}

export default SearchBox