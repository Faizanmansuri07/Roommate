import nodemailer from 'nodemailer';
import User from '../models/userModel.js';
import jwt from "jsonwebtoken"

// In-memory storage for OTPs
const otpStore = {}; 

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export const sendOTP = async (req, res) => {
    const { email,currentState, role } = req.body;
    const name = email.substring(0, email.indexOf("@"));
    if (!email) return res.status(400).send("Email is required");

    if(currentState == "Register") {
        const user  = await User.findOne({where : {name}})
        console.log(user);
        
        if(user) {
            return res.status(400).json({message : "User already registered"})
        }   else {
            const newUser = await User.create({
                name,
                role
            })
        }
    }
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store in variable
    otpStore[email] = otp;

    // Delete after 5 minutes
    setTimeout(() => { delete otpStore[email]; }, 300000);

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Your Verification Code",
            text: `Your OTP is: ${otp}`
        });
        res.status(200).json({success : true,message: "OTP sent to email" });
    } catch (error) {
        res.status(500).json({sucess : false ,message: "Error sending email", error });
    }
};

export const verifyOTP = async(req, res) => {
    const { email, otp } = req.body;
    const name = email.substring(0, email.indexOf("@"));


    if (otpStore[email] && otpStore[email] === otp) {
        delete otpStore[email]; // Success! Remove it so it can't be used again

        const user = await User.findOne({where : {name}})

        const token = jwt.sign({
            id : user.id,
            name : user.name,
            role : user.role
        }, process.env.JWT_SECRET, {expiresIn : "7d"})

        res.cookie("token", token, {
            httpOnly: true,     
            secure: false,      
            sameSite: "strict", 
          maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({success : true , user : {name : user.name, role : user.role} ,message: "OTP verified successfully!" });
    } else {
        return res.status(400).json({success : false ,message: "Invalid or expired OTP" });
    }
};