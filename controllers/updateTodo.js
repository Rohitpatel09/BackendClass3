// importing the models
const Todo=require('../models/Todo')

const updateTodo=async(req,res)=>{
    try {
        const id=req.params.id;
        const {title,description}=req.body; //this is fetched form client request what he want to update (ye user ki request me se nikal ke aaega ki vo kya cheez update krna chahata h)
        const todo=await Todo.findByIdAndUpdate({_id:id},
        {title,description,updateAt:Date.now()}
    )
        res.status(200).json({
            success:true,
            data:todo,
            message:"Updated Successfully"
        })
    }
    catch (err) {
        console.log(err);
        console.error(err);
        res.status(500).json({
            success:false,
            error:err.message,
            message:'server error'
        })
    }
}

module.exports=updateTodo;