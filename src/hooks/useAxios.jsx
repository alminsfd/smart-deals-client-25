import axios from "axios";



const useAxios = () => {

    const InstanceAxios = axios.create({
        baseURL: 'http://localhost:5000'
    })
    return InstanceAxios
};

export default useAxios;