// useAuth Custom Hook


import {AuthContext} from '../context/AuthContext.jsx';
import { useContext } from "react";



const useAuth = () => {
  const Authinfo= useContext(AuthContext)
  return Authinfo
};

export default useAuth;