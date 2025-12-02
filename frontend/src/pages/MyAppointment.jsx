
import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyAppointment = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return "";
    const dateArray = slotDate.split('_');
    if (dateArray.length < 3) return slotDate;
    const day = dateArray[0];
    const month = months[Number(dateArray[1]) - 1] || "";
    const year = dateArray[2];
    return `${day} ${month} ${year}`;
  };

  // Fetch appointments
  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { 
          Authorization: `Bearer ${token}`
         }
      });

      if (data.success) {
        setAppointments(data.appointments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Cancel appointment
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { 
          Authorization: `Bearer ${token}`
         } }
      );

      if (data.success) {
        toast.success(data.message);
        setAppointments(prev => prev.map(a =>
          a._id === appointmentId ? { ...a, cancelled: true } : a
        ));
      } else {
        toast.error(data.message);
      }
      getDoctorsData();
    } catch (error) {
      console.log(error , 'kdb');
      toast.error(error.message);
    }
  };

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Appointment payment',
      description: 'Appointment payment',
      order_id: order.id,
      handler: async (response) => {
        console.log("Payment Success", response);
        toast.success("Payment Successful!");
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };


  const appointmentRazorpay = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + '/api/user/payment-razorpay', { appointmentId }, {
        headers: { 
          Authorization: `Bearer ${token}`
         }
      })
      if (data.success) {
        initPay(data.order);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }


  useEffect(() => {
    if (token) getUserAppointments();
  }, [token]);

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b border-b-gray-300'>My appointments</p>
      <div>
        {appointments.map((item) => {
          // Ensure cancelled is treated as boolean
          const isCancelled = item.cancelled === true || item.cancelled === "true";

          return (
            <div key={item._id} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b border-b-gray-300'>
              <div>
                <img className='w-32 bg-indigo-50' src={item.docData.image} alt={item.docData.name} />
              </div>
              <div className='flex-1 text-sm text-zinc-600'>
                <p className='text-neutral-800 font-semibold'>{item.docData.name}</p>
                <p>{item.docData.speciality}</p>
                <p className='text-zinc-700 font-medium mt-1'>Address</p>
                <p className='text-xs'>{item.docData.address.line1}</p>
                <p className='text-xs'>{item.docData.address.line2}</p>
                <p className='text-xs mt-1'>
                  <span className='text-sm text-neutral-700 font-medium'>Date & Time : </span>
                  {slotDateFormat(item.slotData)} | {item.slotTime}
                </p>
              </div>
              <div className='flex flex-col gap-2 justify-end'>

                {!item.cancelled && !item.isCompleted && (
                  <button
                    onClick={() => appointmentRazorpay(item._id)}
                    className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-[#023666] hover:text-white transition-all duration-300'>
                    Pay Online
                  </button>
                )}
                {!item.cancelled && !item.isCompleted && (
                  <button
                    onClick={() => cancelAppointment(item._id)}
                    className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-500 hover:text-white transition-all duration-300'
                  >
                    Cancel appointment
                  </button>
                )}
                {item.Cancelled && !item.isCompleted && (
                  <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>
                    Appointment Cancelled
                  </button>
                )}
                {item.isCompleted && (
                  <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>
                    Appointment Completed
                  </button>
                )}

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyAppointment;
