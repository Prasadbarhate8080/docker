import mongoose from "mongoose";
const userSchema  = new mongoose.Schema({
    userName:{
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
    }
})

userSchema.pre("save",async function(next) {
    if(this.isModified("password"))
        console.log("password modified")
})

export const userModel = mongoose.model("User",userSchema)