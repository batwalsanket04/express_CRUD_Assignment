const express=require('express')
const app=express()

const HOST='127.0.0.1'
const PORT=3000 || process.env.PORT;

//middleware

app.use(express.static('public'))
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.set("view engine","ejs")

// db  Connection
const conn=require('./config/db')
// schema
const student=require('./model/studentSchema');
const studentSchema = require('./model/studentSchema');



app.get('/',(req,res)=>{

    res.render('home.ejs')
    
})

app.post('/submitstudent',async(req,res)=>{

    try{
          const result=new student(req.body)
          await  result.save();
          console.log("data Inserted Successfully..!"+result) 
          res.redirect("read")    

    }catch(err){
    console.log("Failed to insert..!")
    }
    
})

app.get('/read',async(req,res)=>{
    try{
        const result=await student.find()
        const obj={data:result}
        res.render("read.ejs",obj)
    }catch(err){
console.log(err)
    }
     
})

app.get('/delete/:id',async(req,res)=>{
 try{

    const id=req.params.id;
    const result=await student.findByIdAndDelete(id);
     console.log("User Deleted Successfully..!")
     res.redirect("/read")
 }catch(err){
  console.log("Deleted Failed..!")
 }

})

app.get('/edit/:id',async(req,res)=>{
   try{
      const id=req.params.id;
      const result=await student.findById(id)
      const obj={data:result}
      res.render('edit.ejs',obj)
   }catch(err){

   }
})
app.post('/update/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await student.findByIdAndUpdate(id, req.body, { new: true });

    console.log(" Updated Successfully...!", result);
    res.redirect("/read");
  } catch (err) {
    console.log(" Update Failed..!", err);
  }
});



app.listen(PORT,HOST,(req,res)=>{

    console.log(`Server is Running On:http://${HOST}:${PORT}`)

})