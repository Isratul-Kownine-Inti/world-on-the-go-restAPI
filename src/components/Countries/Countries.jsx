import React, { use } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const countries = use(countriesPromise);
    console.log(countries);
    return (
        <div>
            <h2>Traveling Countries : {countries.length}</h2>
          <div className='countries'>
              {
                countries.map(country => <Country key={Country.cca3} country={country}></Country>)
            }
          </div>
        </div>
    );
};

export default Countries;