import React from 'react';
import { useRef } from 'react';
import { useLoaderData, useParams } from 'react-router';

import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios';


const Moredeatails = () => {
    const Productdata = useLoaderData()
    // console.log(Productdata)
    const [bids, setBits] = useState([])
    const { id } = useParams()
    const { user } = useContext(AuthContext)
    console.log(user)
    const buttonref = useRef()
    const handleform = (e) => {

        e.preventDefault()
        const Name = e.target.name.value
        const email = e.target.email.value
        const Valusebids = e.target.bids.value
        const numBids=parseInt(Valusebids)
        console.log(id, email, Name, bids)
        const Newobject = {
            productId: id,
            buyer_name: Name,
            buyer_email: email,
            bid_price: numBids,
            buyer_image: user?.photoURL,
            product_name:Productdata[0].title


        }

        fetch('http://localhost:5000/bids', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(Newobject),

        })
            .then(res => res.json())
            .then(data => {
                console.log('after add bis', data)
                if (data.insertedId) {
                    buttonref.current.close()
                    Newobject._id=data.insertedId
                   const Newobjects=[...bids,Newobject]
                   Newobjects.sort((a,b)=>b.bid_price - a.bid_price)
                    setBits(Newobjects)
                }
            }
        )
        // window.location.reload()
    }
    const handlebtn = () => {
        buttonref.current.showModal()
    }

    useEffect(() => {
       axios.get(`http://localhost:5000/products/bids/${id}`)
       .then(data=>{
        console.log(data.data)
        setBits(data.data)
       })
    }, [id])

    // useEffect(() => {
    //     fetch(`http://localhost:5000/products/bids/${id}`)
    //         .then(res => res.json())
    //         .then(data => {
    //             console.log('form database data', data)
    //             setBits(data)
    //         })
    // }, [id])
    return (
        <div>
            <button onClick={handlebtn} className='btn btn-primary' >Buy products</button>
            <dialog id="my_modal_5" ref={buttonref} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Hello!</h3>
                    <p className="py-4">Press ESC key or click the button below to close</p>
                    <form onSubmit={handleform} action="">
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" defaultValue={`${user?.email || ''}`} name='email' readOnly />

                            <label className="label">Name</label>
                            <input type="text" className="input" defaultValue={user?.displayName || ''} readOnly name='name' />
                            <label className="label">Bids</label>
                            <input type="text" className="input" placeholder='Enter your bid' name='bids' />
                            <button className="btn btn-neutral mt-4">Submit</button>
                        </fieldset>
                    </form>
                    <div className="modal-action">
                        <form method="dialog">

                            <button className="btn">Close</button>
                        </form>
                    </div>
                </div>
            </dialog>
            <span className='text-red-800 text-5xl' > the bids is  {bids.length}</span>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>SL No</th>
                            <th>Seller</th>
                            <th>Products</th>
                            <th>Bids Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            bids.map((bid, index) => <tr key={bid._id} >
                                <td>
                                    {
                                        index + 1
                                    }
                                </td>

                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={bid.buyer_image}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{bid.buyer_name}</div>
                                            <div className="text-sm opacity-50">{bid.buyer_email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>{bid. product_name}</td>
                                <td>
                                    <span className="badge badge-ghost badge-sm">{bid.bid_price}</span>
                                </td>
                                <th>
                                    <button className="btn btn-ghost btn-xs">details</button>
                                </th>
                            </tr>)
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Moredeatails;