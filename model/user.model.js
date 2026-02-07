const { Schema , model} = require("mongoose");
const bcrypt =require("bcrypt")

const userSchema = new Schema ({
    fullname:{
        type : String,
        require : true,
        lowercase : true,
        trim : true,
    },
    password:{
        type : String,
        require : true,
        trim : true,
    },

    email :{
        type : String,
        require : true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // regex
            'Invalid email']
    },
    mobile:{
        type: String,
        trim:true
    }
}, {timestamps:true})

userSchema.pre("save" ,async function(next){
    const count =await model("User").countDocuments({mobile : this.mobile})
    if(count>0)
        throw next(new Error('mobile alredy exist'))
    next()
})

userSchema.pre("save", async function(next){
   const count = await model("User").countDocuments({email : this.email})
    if(count>0)
        throw next (new Error("Email alredy exist"))
    next()
})

userSchema.pre("save" ,async function(next){
    const encryptedPassword = await bcrypt.hash (this.password.toString(),12)
    this.password =(encryptedPassword)
    next()
})


const UserModel =model("User" , userSchema)
module.exports = UserModel

