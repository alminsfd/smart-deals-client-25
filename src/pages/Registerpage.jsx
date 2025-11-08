import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router';
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { useState } from 'react';

const Registerpage = () => {
    const { loginWihtGoogle, setUser, error, setError, registar, userUpdateprofile, varification, setLoader,logout } = useContext(AuthContext)
    const [password, setPassword] = useState(true)
    const navigate = useNavigate()
    const passwordbtn = () => {
        setPassword(!password)
    }
    const submitFrom = (e) => {
        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value
        const name = e.target.name.value
        const photo = e.target.photo.value
        const update =
        {
            displayName: name,
            photoURL: photo
        }
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email)) {
            return setError('Email is invalid ')
        }

        if (!/[A-Z]/.test(password)) {
            return setError("At least one uppercase letter required");
        }
        if (!/[a-z]/.test(password)) {
            return setError("At least one lowercase letter required");
        }
        if (!/\d/.test(password)) {
            return setError("At least one number required");
        }
        if (!/[^A-Za-z0-9]/.test(password)) {
            return setError("At least one special character required");
        }
        if (password.length < 8) {
            return setError("Password must be at least 8 characters long");
        }

        setError('')
        registar(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                userUpdateprofile(update)
                    .then(() => {
                        varification()
                            .then(() => {

                                if (!user.emailVerified) {
                                    setLoader(false)
                                    logout()
                                    alert('Please varified your mail!')
                                    navigate('/login')
                                    return
                                }
                                setUser({...update,user})
                            })
                    })
                    .catch(error=>{
                        setError(error.message)
                    })
                    
                    




            })
            .catch((error) => {
                const errorMessage = error.message;
                setError(errorMessage)
            });
        e.target.reset()
    }

    const handleClickedbtn = () => {
        loginWihtGoogle()
            .then((result) => {
                const user = result.user;
                setUser(user)
            }).catch((error) => {
                const errorMessage = error.message;
                console.log(errorMessage)
            });

    }
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse w-full ">

                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <form onSubmit={submitFrom} >
                            <div className="card-body">
                                <h2 className='text-4xl text-center font-semibold' >Register Now!</h2>
                                <p className='text-center text-sm text-[#001931] font-medium ' >Already have an account? <Link to='/login' className='text-violet-600' >Login Now</Link></p>
                                <fieldset className="fieldset">
                                    {/* name */}
                                    <label className="label">Name</label>
                                    <input type="text" className="input" placeholder="Enter your name" name='name' required />
                                    <label className="label">Image-URL</label>
                                    {/* photo */}
                                    <input type="url" className="input" placeholder="Enter your image URL" name='photo' required />
                                    <label className="label">Email</label>
                                    <input type="email" className="input" placeholder="Email" name='email' required />
                                    <label className="label">Password</label>
                                    <div className='relative' >
                                        <input type={password ? "password" : "text"} className="input" placeholder="Password" name='password' required />
                                        <button type='button' onClick={passwordbtn} className="btn btn-xs absolute top-2 right-7">{password ? <FaRegEye /> : <FaEyeSlash />}</button>
                                    </div>



                                    <p className='text-red-600 font-medium' >{error}</p>
                                    <button className="btn mt-4  bg-linear-to-r  from-[#632EE3] to-[#854cd4] text-white font-medium ">Register</button>
                                    <button onClick={handleClickedbtn} className="btn bg-white text-black border-[#e5e5e5]">
                                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                        Sign up Google
                                    </button>
                                </fieldset>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

    ;

export default Registerpage;