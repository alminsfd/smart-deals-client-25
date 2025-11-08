import React from 'react';
import useAuth from '../hooks/useAuth';
import useSecureAxios from '../hooks/useSecureAxios';

const Createproducts = () => {
    const { user } = useAuth()
    const instance = useSecureAxios()
    const handleform = (e) => {

        e.preventDefault()
        const Name = e.target.name.value
        const photo = e.target.photo.value
        const Max_price = e.target.Max_price.value
        const Min_price = e.target.Min_price.value

        console.log(photo, Name, Min_price, Max_price)
        const Newobject = {

            photo,
            Name,
            Min_price,
            Max_price,
            Buyer_name: user.displayName,
            Buyer_email: user.email


        }

        instance.post('/products', Newobject)
            .then(data => {
                console.log(data.data)
            })



    }
    return (
        <div className='max-w-11/12 mx-auto' >
            <form onSubmit={handleform} action="">
                <fieldset className="fieldset">

                    <label className="label">Name</label>
                    <input type="text" className="input" placeholder='Enter your name' name='name' />
                    <label className="label">Photo</label>
                    <input type="url" className="input" placeholder='Enter your url' name='photo' />

                    <label className="label">Min price</label>
                    <input type="text" className="input" placeholder='Enter your Min price' name='Min_price' />
                    <label className="label">Max price</label>
                    <input type="text" className="input" name='Max_price' placeholder='Enter your max price' />
                    <button className="btn btn-neutral w-1/12 mt-4">Submit</button>
                </fieldset>
            </form>
        </div>
    );
};

export default Createproducts;