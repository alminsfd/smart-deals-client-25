// Common Navbar Component

import React, { useContext } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {

    const { user, logout, loader } = useContext(AuthContext)
    const logoutBtn = () => {
        logout()
    }
    const links = <>

        <li> <Link to='/'>Home</Link> </li>
        <li> <Link to='/allproducts'>All Products</Link> </li>
        <li> <Link to='/createproduct'>Create Product</Link> </li>
        <li> <Link to='/myproducts'>My Products</Link> </li>



    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <h1 className=" text-3xl  text-[#001931] font-bold te ">Smart<span className=' bg-linear-to-r  from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text ' >Deals</span></h1>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                    {
                        loader ? <h2>Loading...</h2> :
                            user && <>

                                <li> <Link to='/bids'>My Bids</Link> </li>
                            </>
                    }
                </ul>
            </div>
            <div className="navbar-end space-x-3.5">
                {loader ? (
                    <h2>Loading...</h2>
                ) : (
                    <>
                        

                        {user ? (
                            <div className='flex items-center space-x-1.5' >
                                <img
                            title={user?.displayName || ''}
                            className="w-11 rounded-full cursor-pointer"
                            src={user?.photoURL }
                            referrerPolicy='no-referrer'
                            alt={user?.displayName || 'User avatar'}
                        />
                            <button onClick={logoutBtn} className="btn btn-outline btn-primary">
                                Logout
                            </button>
                            </div>
                        ) : (
                            <>
                                <Link
                                    to="/register"
                                    className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white"
                                >
                                    Register
                                </Link>
                                <Link to="/login" className="btn btn-outline btn-primary">
                                    Login
                                </Link>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;