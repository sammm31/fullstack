const mongoose=require("mongoose")
const taskSchema=new mongoose.Schema({
    title:{type:String,
        required:true,
        minLength:3
    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    },
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
}
})
module.exports=mongoose.model("Tasks",taskSchema);