const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20
    },
    password:{
        type:String,
        // required:true,
        // unique:true
        sparse:true
    },
    emailId:{
        type:String,
        // required:true,
        unique:true,
        trim:true,
        immutable:true,
        lowercase:true,
        sparse: true
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    problemSolved:{
        type:[String]
    },
    googleId:{
        type:String,
        unique:true,
        sparse:true
    },
    githubId:{
        type:String,
        unique:true,
        sparse:true
    },
    photo: {
        type:String
    }
},{
    timestamps:true
});

const User = mongoose.model("User",userSchema);
module.exports = User;