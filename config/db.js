const mongoose=require('mongoose')

const connection=async()=>{

    try{

        await mongoose.connect("mongodb://localhost:27017/submission")

        console.log("DB Connected successfully...!")
        console.log(mongoose.connection.readyState);

    }catch(err){
       console.log("Connection Failed..!",err)
    }
}
 connection();
 
module.exports=connection;