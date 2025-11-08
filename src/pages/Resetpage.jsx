import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Resetpage = () => {
    const { resetPassword, setError, error } = useContext(AuthContext)
    const resetPasswordbtn = (e) => {
        e.preventDefault()
        const email = e.target.email.value
        console.log(email)

        resetPassword(email)
            .catch((error) => {

                const errorMessage = error.code;
                setError(errorMessage)

            });

    }
    return (
        <div className='flex justify-center items-center  min-h-screen  ' >
            <form onSubmit={resetPasswordbtn} >
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-md  border p-5 ">


                    <label className="label">Email</label>
                    <input type="email" className="input w-full " placeholder="Enter your email" required name='email' />
                    <p className='text-red-600 font-medium' >{error}</p>
                    <button className="btn btn-neutral mt-4">reset password</button>
                </fieldset>
            </form>
        </div>
    );
};

export default Resetpage;