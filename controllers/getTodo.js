const Todo=require('../models/Todo');



const getTodo=async(req,res)=>{
    try {
        //fetch all todo items from database
       const todos= await Todo.find({});
        res.status(200).json({
            success: true,
            data:todos,
            message:"Enter Todo Data is fetched"
            
        })
    }
    catch(error){
        console.log(error);
        console.error(error);
        res.status(500).json({
            success:false,
            error:"Server Error",
            message:err.message,
    })
    }
}

module.exports=getTodo;