import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext.jsx';
import axios from 'axios';
import { toast } from 'react-toastify';
import {DoctorContext} from '../context/DoctorContext.jsx';
import { Link } from 'react-router-dom';

const Login = () => {
    const [state, setState] = useState('Admin');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { setAToken, backendUrl } = useContext(AdminContext);
    const {setDToken} = useContext(DoctorContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        try {
            if (state === 'Admin') {
                const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password });
                                                                                        
                if (data.success) {
                    toast.success('Login Successful!');
                    setAToken(data.token);
                    localStorage.setItem('aToken', data.token);
                }else {
                //tostify
                toast.error(data.message || 'Login Failed!');
                }

            }else{
                const {data} = await axios.post(backendUrl + '/api/doctor/login' , {email, password})
                if (data.success) {
                    toast.success('Login Successful!');
                    setDToken(data.token);
                    console.log(data.token);
                    localStorage.setItem('dToken', data.token);
                }else {
                //tostify
                toast.error(data.message || 'Login Failed!');
                }

            }


        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Something went wrong!');
        }
    }

    return (
        <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
                <p className='text-2xl font-semibold m-auto'><span className='text-[#023666]'>{state}</span> Login</p>
                <div className='w-full'>
                    <p>Email</p>
                    <input onChange={(e) => setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type='email' required />
                </div>
                <div className='w-full'>
                    <p>Password</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} className='border border-[#DADADA] rounded w-full p-2 mt-1' type='password' required />
                </div>
                <button className=' cursor-pointer bg-[#023666] text-white w-full py-2 rounded-md text-base'>Login</button>
                {
                    state === 'Admin'
                        ? <p>Doctor Login? <span className='cursor-pointer text-[#023666] underline' onClick={() => setState('Doctor')}> Click here</span></p>
                        : <p>Admin Login? <span className='cursor-pointer text-[#023666] underline' onClick={() => setState('Admin')}><Link to='/admin-dashboard'>Click here</Link> </span></p>
                }
            </div>
        </form>
    )
}

export default Login