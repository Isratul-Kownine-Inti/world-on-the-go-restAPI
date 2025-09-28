import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountry, handleVisitedFlags }) => {
    // console.log(country);
    const [visited, setVisited] = useState(false)
    const handleVisited = () => {
        // console.log("visitteed clicked")
        // setVisited(true);

        // if(visited === true)
        // {
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // setVisited(!visited);
        const newVisited = !visited;
        setVisited(newVisited);
        if(newVisited)
        {
               handleVisitedCountry(country);
        }
       
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <h2>Name :{country.name.common}</h2>
            <img src={country.flags.png} alt="" />
            {/* <p>Independent : {country.independent ? "Free":"Not Free"}</p> */}
            <p>Population : {country.population}</p>
            <button className={visited ? 'btn-visited' : 'btn-notvisited'} onClick={handleVisited}>{
                visited ? "Visited" : "Not Visited"
            }
            </button>
            <button onClick={() => handleVisitedFlags(country.flags.png)}>Visited Flags</button>
        </div>
    );
};

export default Country;