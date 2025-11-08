import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';

const Login = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { loginWihtGoogle, setUser, error, setError, login } = useContext(AuthContext)
    const submitFrom = (e) => {
        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email)) {
            return setError('Email is invalid ')
        }
        setError('')
        login(email, password)
            .then((userCredential) => {
               
                const user = userCredential.user;
                setUser(user)
                alert('Succesfull Login')
               
            })
            .catch((error) => {
                const errorMessage = error.message;
                setError(errorMessage)
            });

    }
    const handleClickedbtn = () => {
        loginWihtGoogle()
            .then((result) => {
                const userinfo = result.user;
                const newUser = {
                    name: userinfo.displayName,
                    email: userinfo.email,
                    photo: userinfo.photoURL
                }
                fetch('http://localhost:5000/users', {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(newUser),
                })
                setUser(userinfo)
                navigate(location.state || '/')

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
                                <h2 className='text-4xl text-center font-semibold' >Login</h2>
                                <p className='text-center text-sm text-[#001931] font-medium ' >Don't have an account? <Link to='/register' className='text-violet-600' >Register Now</Link></p>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input type="email" className="input" placeholder="Email" name='email' required />
                                    <label className="label">Password</label>
                                    <input type="password" className="input" placeholder="Password" name='password' required />
                                    <Link to='/reset' className='link link-hover' >Forgot password?</Link>
                                    <p className='text-red-600 font-medium' >{error}</p>
                                    <button className="btn mt-4  bg-linear-to-r  from-[#632EE3] to-[#854cd4] text-white font-medium ">Login</button>
                                    <button onClick={handleClickedbtn} className="btn bg-white text-black border-[#e5e5e5]">
                                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                        Login with Google
                                    </button>
                                </fieldset>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;