
const { Schema,model , mongoose } = require("mongoose");
const shareSchema = new Schema({
    from :{
        type :mongoose.Types.ObjectId,
        ref: "User",
        require : true
    },
    to:{
        type: String,
        require: true
    },
    file :{
        type : mongoose.Types.ObjectId
    }
} , {timestamps: true})

const ShareModel = model("share",shareSchema)
module.exports = ShareModel