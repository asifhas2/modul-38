import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './countrys.css'

const Countrs = ({countrisPromis}) => {
    const [visitedCountry, setVisitedCountry]=useState([])

    const handelVisitedCountry = (country) =>{
        console.log("handel visited country clicked ",country)
        const newVisitedCountry = [...visitedCountry,country]
        setVisitedCountry(newVisitedCountry)
    }

    
    const countresData = use(countrisPromis)
    const countres = countresData.countries



    console.log(countres)
    return (
        <div >
            <h1>In the country: {countres.length} </h1>
            <h2>Tottal visited country :{visitedCountry.length} </h2>
            <ol>
                {
                    visitedCountry.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className='countries'>
                
                {
                countres.map(country =><Country country = {country} handelVisitedCountry= {handelVisitedCountry} ></Country>)
                 }
            </div>
        </div>
    );
};

export default Countrs;