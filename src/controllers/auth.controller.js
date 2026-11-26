const userModel=require('../models/user.model')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
const emailService=require('../services/email.service');
const tokenBlackListModel=require('../models/blackList.model')

//user register controller
//post  /api/auth/register

async function UserRegister(req,res){
    const {email,password,name}=req.body;
    const isExists=await userModel.findOne({
        email:email
    })

    if(isExists){
        return res.status(422).json({
            message:"User already exits with this email",
            status:"failed"
        })
    }
    

    const hash=await bcrypt.hash(password,10);
    const user=await userModel.create({
        email:email,password:hash,name:name
    })
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})
    res.cookie("token",token);
    res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },
        token:token
    })
    await emailService.sendRegistrationEmail(user.email,user.name);
}

// user login controller
//post /api/auth/login 

async function UserLogin(req,res){
    const {email,password}=req.body
    const user=await userModel.findOne({email}).select("+password")
    if(!user){
        return res.status(401).json({
            message:"Email or password is invalid"
        })
    }

    const isValidPassword=await user.comparePassword(password);
    if(!isValidPassword){
        return res.status(401).json({
            message:"email or password is invalid"
        })
    }

     const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})
    res.cookie("token",token);
    res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },
        token:token
    })
   

}

async function UserLogout(req,res){
    const token=req.cookies.token||req.headers.authorization?.split(" ")[1]
    if(!token){
        return res.status(200).json({
            message:"User logged out successfully"
        })
    }
    res.cookie("token","")
    await tokenBlackListModel.create({
        token:token
    })
    res.status(200).json({
        message:"User logger successfully"
    })
}

module.exports={
    UserRegister,
    UserLogin,
    UserLogout
}