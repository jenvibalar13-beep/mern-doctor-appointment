import validetor from 'validator'
import bcrypt from 'bcrypt'
import { v2 as cloudinary } from 'cloudinary'
import jwt from 'jsonwebtoken'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appiontmentModel.js'
import userModel from '../models/userModel.js'
//API for adding doctor
const addDoctor = async (req, res) => {
    try {
        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body
        const imageFile = req.file

        //checking for all data to add doctor
        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
            return res.status(400).json({ success: false, message: "Missing Details" })
        }

        //validation email farmat
        if (!validetor.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Please enter valid email" })
        }

        //validation strong password
        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "Please enter strong password" })
        }

        //hashing password
        const hashPassword = await bcrypt.hash(password, 10)

        //upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: 'image' })
        const imageUrl = imageUpload.secure_url

        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address),
            date: Date.now()
        }

        //create 
        const createDoctor = await doctorModel.create(doctorData)
        return res.status(200).json({ success: true, message: "Doctor added successfully", data: createDoctor })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}


//----------- Api for admin Login -----------
const lodinAdmin = async (req, res) => {
    try {
        const { email, password } = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({email}, process.env.JWT_SECRET, { expiresIn: "7d" })
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: "Invalid Credentials" })
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//Api to get all doctors list for admin penal
const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select('-password')
        res.json({ success: true, doctors })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//API to get all appointments list
const appointmentsAdmin = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({});
        res.json({ success: true, appointments })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

//Api for appointment cancellation
const appointmentCancel = async (req, res) => {
    try {
        const { appointmentId } = req.body;

        const appointmentData = await appointmentModel.findById(appointmentId);

        if (!appointmentData) {
            return res.json({ success: false, message: 'Appointment not found' });
        }

     
        // release doctor slot before deletion
        const { docId, slotData, slotTime } = appointmentData;
        const doctorData = await doctorModel.findById(docId);
        if (doctorData) {
            let slots_booked = doctorData.slots_booked;
            slots_booked[slotData] = slots_booked[slotData].filter(e => e !== slotTime);
            await doctorModel.findByIdAndUpdate(docId, { slots_booked });
        }

        // delete appointment from DB
        await appointmentModel.findByIdAndDelete(appointmentId);

        res.json({ success: true, message: 'Appointment deleted successfully' });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

//Api to get dashboard data for admin panel
const adminDashboard = async (req , res) => {
    try{

        const doctors = await doctorModel.find({})
        const users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        const dashData = {
            doctors : doctors.length,
            appointments : appointments.length,
            patients : users.length,
            latestAppointments : appointments.reverse().slice(0,5)
        }
        res.json({success : true , dashData})
        
    }catch(error){
        console.log(error);
        res.json({success : false, message:error.message})
    }
}


export { addDoctor, lodinAdmin, allDoctors, appointmentsAdmin, appointmentCancel, adminDashboard }