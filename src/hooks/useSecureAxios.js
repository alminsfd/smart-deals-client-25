import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";


const useSecureAxios = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const instance = axios.create({
        baseURL: 'http://localhost:5000'
    })

    useEffect(() => {
        const requestIntercepter = instance.interceptors.request.use((config) => {
            const Token = user.accessToken
            if (Token) {

                config.headers.Authorization = `Bearer ${user.accessToken}`
            }
            return config
        })

   const responseIntercepter=  instance.interceptors.response.use(response => {
            return response
        }, error => {
            const status = error.status
            if (status === 401 || status === 403) {
                logout()
                    .then(() => {
                        navigate('/login')
                    })
            }
        }
        )

        return () => {
            instance.interceptors.request.eject(requestIntercepter)
            instance.interceptors.response.eject(responseIntercepter)
        }
    }, [user, instance,logout,navigate])
    return instance
};

export default useSecureAxios;