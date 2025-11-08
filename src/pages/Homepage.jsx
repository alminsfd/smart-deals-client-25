

import React from 'react';
import { Suspense } from 'react';
import Leasetest from '../components/Leasetest';

const Homepage = () => {
    const promise=fetch('http://localhost:5000/products-leatest')
    .then(res=>res.json())

    return (
        <div>
          <Suspense fallback={<p>loading...</p>} >
          
          <Leasetest promise={promise} ></Leasetest>
          </Suspense>  
        </div>
    );
};

export default Homepage;