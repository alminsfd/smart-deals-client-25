// Auth Provider

import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../services/firebase.config';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
// import useAxios from '../hooks/useAxios';



const AuthProvider = ({ children }) => {
    // const axos=useAxios()
    const Gooleprovider = new GoogleAuthProvider();
    const [user, setUser] = useState(null)
    const [error, setError] = useState('')
    console.log(user)
    const [loader, setLoader] = useState(true)

    const registar = (email, password) => {
        setLoader(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const login = (email, password) => {
        setLoader(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const logout = () => {
        setLoader(true)
        return signOut(auth)
    }

    const resetPassword = (email) => {
        setLoader(true)
        return sendPasswordResetEmail(auth, email)
    }
    const varification = () => {
        setLoader(true)
        return sendEmailVerification(auth.currentUser)
    }

    const userUpdateprofile = (obj) => {
        setLoader(true)
      return  updateProfile(auth.currentUser, obj)
    }

    const loginWihtGoogle = () => {
        return signInWithPopup(auth, Gooleprovider)
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {

            // if(user){
            //     const loggeduser={email:user.email}
            //     axos.post('/getToken',loggeduser)
            //     .then(data=>{
            //         console.log('getting the token',data.data);
            //         localStorage.setItem('Token',(data.data.Token))
            //     }
            //     )
            // }
            // else{
            //     localStorage.removeItem('Token')
            // }
    
            setLoader(false)
            setUser(user)
        })

        return () => unSubscribe()
    }, [])


    const Authinfo = {
        registar,
        login,
        logout,
        resetPassword,
        varification,
        userUpdateprofile,
        user,
        setUser,
        loader,
        setLoader,
        loginWihtGoogle,
        error,
        setError
    }


    return (
        <AuthContext.Provider value={Authinfo} >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
