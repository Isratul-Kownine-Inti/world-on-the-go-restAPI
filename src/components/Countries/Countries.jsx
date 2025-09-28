import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'


const Countries = ({ countriesPromise }) => {

    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const handleVisitedCountry = (country) => {
        console.log("visited country clicked so far!")
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries);
    }

    const handleVisitedFlags = (flag) => {

        const newVisitedFlags = [...visitedFlags,flag];
        setVisitedFlags(newVisitedFlags);
    }

    const countries = use(countriesPromise);
    console.log(countries);
    return (
        <div>
            <h2>Traveling Countries : {countries.length}</h2>
            <h3>Visited Country so far :{visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li>{country.name.common}</li>)
                }
            </ol>

            <div className='visited-flags-container'>
               {
                visitedFlags.map((flag,index)=><img key={index} src={flag} alt="" />

                )
               }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={Country.cca3}
                        handleVisitedCountry={handleVisitedCountry}
                        handleVisitedFlags={handleVisitedFlags}
                         country={country}>

                    </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;