const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type:String,
            required:true,
            trim:true,
        },
        lastName: {
            type:String,
            required:true,
            trim:true,
        },
        email:{
            type:String,
            required:true,
            trim:true,
        },
        password:{
            type:String,
            required:true,
        },
        accountType:{
            type:String,
            enum:["Admin","Instructor","Student"],
            required:true,
        },
        active: {
            type: Boolean,
            default: true,
        },
        approved: {
            type: Boolean,
            default: true,
        },
        additionalDetails:{
            type:mongoose.Schema.ObjectId,
            required:true,
            ref:"Profile",
        },
        courses: [
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"Course",
            }
        ],
        image:{
            type:String,
            required:true,
        },
        token: {
            type:String,
        },
        resetPasswordExpires:{
            type:Date,
        },
        
        courseProgress: [
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"CourseProgress",
            }
        ],
    },
    {timestamps:true}
);

// never send these to the client, even when populated inside another doc
const hideSecrets = {
    transform: (doc, ret) => {
        delete ret.password;
        delete ret.token;
        delete ret.resetPasswordExpires;
        return ret;
    },
};
userSchema.set("toJSON", hideSecrets);
userSchema.set("toObject", hideSecrets);

module.exports = mongoose.model("User",userSchema);