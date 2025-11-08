import React from 'react';
import { use } from 'react';
import Product from './Product';

const Leasetest = ({promise}) => {
    const Productsdata=use(promise)
    console.log(Productsdata)
    return (
        <div className=' grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 max-w-11/12 mx-auto gap-5 mt-15  ' >
            <h1 className='text-5xl font-bold text-[#001931] col-span-full text-center ' >Recent <span className='word' >Products</span></h1>
            {
                Productsdata.map(data=><Product key={data._id} data={data} ></Product>)
            }
        </div>
    );
};

export default Leasetest;