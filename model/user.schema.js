const mongoose = require("mongoose")
const Bcrypt = require("bcrypt")

const userSchema = mongoose.Schema({

    username:{
        type:String,
        required:true,
        minLength:5,
        maxLength:20
    },
    email:{
        type:String,
        required:true,
        minLength:5,
        maxLength:50,
    },
    password:{
        type:String,
        required:true,
        minLength:8,
        maxLength:50
    },
    role:{
        type:String,
        required:true,
        enum:["user","guest","admin","superadmin"]
    },
    age:{
        type:Number,
        min:15,
        max:100,
        required:true
    },
    address:{
        type:String,
        minLength:10,
        maxLength:50,
        required:true,
    },
    pincode:{
        type:Number,
        min:6,
        max:10,
        required:true
    }
})

// userSchema.pre("save",async function(next) {
//     const salt = await Bcrypt.genSalt(10);
//     const hashPassword = await Bcrypt.hash(this.password,salt)
//     this.password = hashPassword;
//     return next();
// })

// userSchema.methods.comparePassword = async function(password){
//     return await Bcrypt.compare(password,this.password)
    
// }
userSchema.pre("save",async function(next){
    try{
        const salt = await Bcrypt.genSalt(10);
        const hashPassword = await Bcrypt.hash(this.password,salt)
        this.password = hashPassword
        return next()
    }
    catch(err){
        throw new Error(err.message)
    }
})

userSchema.methods.comparePassword = async function(plainPassword) {
    return Bcrypt.compare(plainPassword,this.password)
}


//connecting it to a collection where all the data using that schema will be stored
const Users = mongoose.model("users",userSchema)
module.exports = Users

// const mongoose = require("mongoose")

// const userSchema = mongoose.Schema({

//     username:{
//         type:String,
//         required:true,
//         //lowercase,uppercase or number -> alpha-numeric type of data
//         validate:{
//             validator:function(arg){
//                 return /^[a-zA-Z0-9]+$/.test(arg);
//             },
//             message:props => `${props.value} is not a valid username `
//         },
//     },
//     email:{
//         type:String,
//         required:true,
//         // unique:true,  // avoids the duplicate emails
//         match:/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/
//     },
//     password:{
//         type:String,
//         required:true,
//         minLength:[8,"This is custom error written by me, that says please enter a longer password"],
//         maxLength:20,
//         match:/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
//         select:true // it will not send password whenever we fetch any user data from DB.
//     },
//     role:{
//         type:String,
//         enum:["user","guest","admin","superadmin"]
//     },
//     age:{
//         // only for adults and for people less than 60 years of age, compulsary
//         type:Number,
//         min:18,
//         max:60,
//         required:[true,"Without age, you can't signUp"]
//     },
//     address:{
//         type:String,
//         minLength:10,
//         maxLength:50,
//         required:true,
//     },
//     pincode:{
//         type:Number,
//         min:6,
//         max:10,
//         required:true
//     }
// })

// //connecting it to a collection where all the data using that schema will be stored
// const Users = mongoose.model("users",userSchema)
// module.exports = Users