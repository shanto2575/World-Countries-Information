import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'



const Countries = ({ CountriesPromise }) => {

    const [visitedCountries, setvisitedCountries] = useState([])
    const [VisitedFlag, setVisitedFlag] = useState([])

    const handlerVisitedCountries=(country)=>{
        console.log('click',country)
        const newVisitedCountries=[...visitedCountries,country]
        setvisitedCountries(newVisitedCountries)
    }

    const handlerVisitedFlags=(flags)=>{
        const newVisitedFlags=[...VisitedFlag,flags]
        setVisitedFlag(newVisitedFlags)
    }

    const CountriesData = use(CountriesPromise);
    const Countries = CountriesData.countries;
    return (
        <div>
            <h4>visited Countries : {Countries.length}</h4>
            <p>Total Visited Countries:{visitedCountries.length} </p>
            <p>Total Visited Flags: {VisitedFlag.length}</p>
            <ol>
                {visitedCountries.map(country=><li key={country.cca3.cca3}>{country.name.common}</li>)}
            </ol>
            <div className='visitedCountriesFlags'>
                {
                    VisitedFlag.map((flag,index)=><img key={index} src={flag}></img>)
                }
            </div>
            <div className='countries'>
                {
                    Countries.map(country => <Country
                        key={country.cca3.cca3}
                        country={country} 
                        handlerVisitedCountries={handlerVisitedCountries}
                        handlerVisitedFlags={handlerVisitedFlags}
                        ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;