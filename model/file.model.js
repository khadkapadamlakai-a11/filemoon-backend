const { Schema,model } = require("mongoose");
const { schema } = require("./user.model");

const fileSchema = new Schema({
    filename:{
        type : String,
        tirm : true,
        require : true ,
        lowercase : true,
    },
    path:{
        type: String,
        trim:true,
        require: true,
        lowercase : true,
    },

    type:{
        type : String,
        trim : true,
        require : true,
        lowercase : true,
    },

    size: {
        type:Number
    }
},{timestamps: true})


const FileModel=model("file",fileSchema)
module.exports = FileModel
