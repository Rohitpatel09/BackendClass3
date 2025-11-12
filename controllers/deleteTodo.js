const Todo=require('../models/Todo');

const deleteTodo=async (req,res)=>{

try {
    //we did not delete all the todo we have to delete one todo at a time (means by ID)

    const id=req.params.id;

    const del=await Todo.findByIdAndDelete({_id:id});

    res.status(200).json({
        success:true,
        message:del
    })
} 
catch (err) {
    console.log(err);
    console.error(err);
    res.status(500).json({
        success:false,
        data:err.message,
        error: "Server error"
    })
}

}


module.exports=deleteTodo;









