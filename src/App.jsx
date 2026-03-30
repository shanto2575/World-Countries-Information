import React, { Suspense } from 'react';
import Countries from './Component/Countries/Countries';
import './App.css'

const App = () => {
  const CountriesPromise = fetch('https://openapi.programming-hero.com/api/all')
    .then(res => res.json());
  return (
    <div>
      <h2> World Countries Information</h2>
      <Suspense fallback={<p>Countries Infomation Loading...</p>}>
        <Countries CountriesPromise={CountriesPromise}></Countries>
      </Suspense>
    </div>
  );
};

export default App;