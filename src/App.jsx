
import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'

function App() {

  const countriesPromise = fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,languages,maps,cca3,cca2,area')
  .then(res=>res.json())

  return (
    <>
      
      <h1></h1>
       <Suspense fallback={<h3>Countries are loading.......</h3>}>
         <Countries countriesPromise={countriesPromise}></Countries>
       </Suspense>
     
    </>
  )
}

export default App
