import React, { useState } from 'react';
import './Country.css'

const Country = ({ country,handlerVisitedCountries,handlerVisitedFlags}) => {

    const [visit, setvisit] = useState(false)
    const handler = () => {
        //first 
        // if(visit){
        //     setvisit(false)
        // }
        // else{
        //     setvisit(true)
        // }

        //second 
        // setvisit(visit ? false:true)

        //third
        setvisit(!visit)
        handlerVisitedCountries(country)
    }
    return (
        <div className={`card ${visit && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Capital: {country.capital.capital}</p>
            <p>Region: {country.region.region}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? 'Big Countries' : 'Small Countries'}</p>
            <p>population: {country.population.population}</p>
            <p>Continents: {country.continents.continents}</p>
            <button className='btn' onClick={handler}>{visit ? 'visited' : 'Not visited'}</button>
            <button className='btn' onClick={()=>{handlerVisitedFlags(country.flags.flags.png)}}>Add Visited Flags</button>
        </div>
    );
};

export default Country;