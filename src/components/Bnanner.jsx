import React from 'react';
import heroLeft from '../assets/bg-hero-left.png';
import heroRight from '../assets/bg-hero-right.png';

const Bnanner = () => {
    return (
        <div>
            <div className='bg-linear-to-tr  from-[#FFE6FD] to-[#E0F8F5] space-y-3.5 h-150  ' >
                <div className='relative' >
                    <img src={heroLeft} className='absolute left-0  ' alt="" />
                    <img src={heroRight} className='absolute right-0' alt="" />
                </div>
                <div className='flex flex-col justify-center items-center space-y-3.5 h-150' >
                    <h2 className='text-7xl font-bold text-[#001931] text-center ' >Deal your <span className='word' >Products </span><br />
                        in a <span className='word' >Smart</span> way !</h2>
                    <p className='text-[#627382] text-xl text-center ' >SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!</p>
                    <label className="input  rounded-2xl w-md shadow-2xl border-none ">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" required placeholder="search For Products, Categoriees..." />
                    </label>
                    <div className='flex justify-center items-center space-x-3.5' >
                        <button className='btn  text-white  bg-linear-to-r  from-[#632EE3] to-[#9F62F2]  ' >Watch All Products</button>
                        <button className='btn btn-outline btn-secondary ' >Post an Product</button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Bnanner;