import React, { useState } from 'react';
import './country.css'

const Country = ({country , handelVisitedCountry}) => {
    const [visited,setVisited] = useState(false)
    
    // console.log(country.population.population)
    const handelVisited = () =>{
        if(visited){
            setVisited(false)
        }
        else{
            setVisited(true)
        }

        handelVisitedCountry(country)
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h2>name : {country.name.common}</h2>
            <p>Population : {country.population.population}</p>
            <p>Area : {country.area.area} {country.area.area > 300000 ? "Big country" : "Small country"}</p>
            <button onClick={handelVisited}>
                {
                    visited ? "Visited" : "Not Visited"
                }

            </button>
        </div>
    );
};

export default Country;