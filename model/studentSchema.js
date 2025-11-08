const mongoose=require('mongoose')


const StudentSchema=new mongoose.Schema({

    name:String,
    email:String,
    contactnumber:String,
    course:String,
    batchCode:String,
    joiningDate:Date,
    remark:String
})

module.exports=mongoose.model("student",StudentSchema)