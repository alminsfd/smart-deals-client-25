import React from 'react';
import { useContext } from 'react';
import { useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useState } from 'react';
import useSecureAxios from '../hooks/useSecureAxios';


const Mybids = () => {
    const { user } = useContext(AuthContext)
    const [mybids, setMybids] = useState([])
    const axiosSucurity=useSecureAxios()



    useEffect(() => {
        if (user?.email) {
           axiosSucurity.get(`/bids/?email=${user?.email}`)
           .then(data=>{
            console.log(data.data);
            setMybids(data.data)
           })
        }
    }, [user])
    return (
        <div>
            <p className='text-center text-5xl font-black' > My bids: {mybids.length}</p>
        </div>
    );
};

export default Mybids;