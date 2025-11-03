//In this folder we make the database connection with your express using mongoose

const mongoose=require('mongoose');
require('dotenv').config();

const dbConnect=()=>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true,

    })
    .then(()=>{
        console.log("DB ka connection is successful")
    })
    .catch(()=>{
        console.log("Issue is found")
        console.error(error.message)
        process.exit(1);
    })
}
module.exports=dbConnect;
