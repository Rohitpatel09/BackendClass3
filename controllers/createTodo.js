//import the model
//In controller we write the route handler which is mapped with the modelor schema

//controller me database me store karte h request ko-->request ki body me se data nikal ke database me store krate h


const Todo=require('../models/Todo');

const createTodo=async (req,res) => {
    try {
        //extract title and description from request body
        const {title,description}=req.body;

        //create a new Todo obj and insert in DB
      const response=await Todo.create({title,description})

      //send a json response with a success flag
      res.status(200).json({
        success:true,
        data:response,
        message:'Entry Created Successfuly'
      });
        
    } catch (err) {
        console.log(err)
        console.error(err)
        res.status(500).json({
          success:false,
          data:"internal server error",
          message:err.message,
        })
    }
}

module.exports=createTodo;