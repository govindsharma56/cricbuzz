import mongoose from "mongoose";

let userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['fan','admin'],
        default:'fan'
    },points: {
  type: Number,
  default: 0
}
},{timestamps:true})

let User=mongoose.model('User',userSchema)
export default User;