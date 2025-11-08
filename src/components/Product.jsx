import React from 'react';
import { Link } from "react-router";
const Product = ({ data }) => {
    const {
        image,
        price_min, price_max,
        title,
        _id

    } = data
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-10 pt-10">
                    <img
                        src={image}
                        alt="Shoes"
                        className="rounded-xl" />
                </figure>
                <div className="card-body">
                    <h2 className="text-xl font-blod text-center ">{title}</h2>
                    <p className='text-center' >price-{price_min}-{price_max}</p>
                    <div className="card-actions">
                        <Link to={`productdetails/${_id}`} className="btn btn-secondary w-full">View more</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;