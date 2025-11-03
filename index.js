const express=require('express');
const app=express();

//load config from env files
require('dotenv').config();
const PORT=process.env.PORT || 4000;
//middleware to parse json request body
app.use(express.json());

//import routes for TODO API
const todoRoutes=require('./routes/todos');
//mounting the todo API routes
app.use('/api/v1',todoRoutes);


//start server
app.listen(PORT,()=>{
    console.log(`Server start running at port number :${PORT}` )
})

//connect to the database
const dbConnect=require('./config/database');
dbConnect();

//default routes
app.get('/',(req,res)=>{
    res.send(`<h1>This is Home Page Baby</h1>`)
})