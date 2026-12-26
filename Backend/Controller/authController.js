import User from "../Model/UserModel.js"
import Joi from "joi";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
export const signupController=async(req,res)=>{
      try {
         let{name,email,password,role}=req.body;
         
         let userSchema=Joi.object({
            name:Joi.string().required(),
            email:Joi.string().email().required(),
            password:Joi.string().required(),
            role: Joi.string().valid("fan", "admin").default("fan"),
         })
         let {error,value}=userSchema.validate(req.body);
           if(error){
              return res.status(400).json({message:error.details[0].message})
           }
           let hashedPassword = await bcrypt.hash(password, 10);
         let createUser=await User.create({
            name,
            email,
            password:hashedPassword,
            role
         }) 
         return res.status(201).json({message:"Signup successful"}) 
      } catch (error) {
           return res.status(500).json({message:error.message})
      }
}

export const loginController=async(req,res)=>{
        try {
              let {email,password}=req.body;
                   let isemail=await User.findOne({email});
                     if(!isemail){
                          return res.status(400).json({message:"email not found"})
                     }
                     let ispassword=await bcrypt.compare(password,isemail.password);
                      if(!ispassword){
                          return res.status(403).json({message:"password is invalid"})
                      }
                   let token=jwt.sign(
                         { id: isemail._id,
                           role:isemail.role
                          },
                         process.env.JWT_SECRET_KEY,
                         {expiresIn:"1d"}
                   )
                   return  res.status(200).json({
                     token,user:{id: isemail._id, name: isemail.name, email: isemail.email, role: isemail.role
                     },message:"Login Successul"
                   }) 
        } catch (error) {
            return res.status(500).json({message:error.message})
        }
}