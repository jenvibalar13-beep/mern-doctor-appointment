import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'

const Navbar = () => {
  const { aToken, setAToken  } = useContext(AdminContext)
  const {dToken, setDToken} = useContext(DoctorContext)
  const navigate = useNavigate();
  const logout = () => {
    navigate('/')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')
    dToken && setDToken('')
    dToken && localStorage.removeItem('dToken')
  }
  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b border-b-gray-400 bg-white'>
      <div className='flex items-center gap-2 text-xs'>
        <img className='w-46 sm:w-60 cursor-pointer' src={assets.logo} alt='' />
        <p className='border px-2.5 py-0.2 rounded-full border-gray-500 text-gray-600'>{aToken ? 'Admin' : 'Doctor'}</p>
      </div>
      <button className='bg-[#023666] hover:bg-[#0455a5] transition text-white text-sm px-6 py-2 rounded-full'
        onClick={logout}>
        Logout
      </button>
    </div>
  )
}

export default Navbar