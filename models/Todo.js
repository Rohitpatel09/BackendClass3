const mongoose=require('mongoose');


//Defining the structure of the document which is used by the model(collection)
const todoSchema=new mongoose.Schema(
{
    title:{
        type:String,
        required:true,
        maxLength:50,
    },
    description:{
        type:String,
        required:true,
        maxLength:50,
    },
    createdAt:{
        type:Date,
        required:true,
        default:Date.now()
    },
    updateAt:{
        type:Date,
        required:true,
        default:Date.now()
    }

}
);

module.exports=mongoose.model("Todo",todoSchema); //! collection is created in db