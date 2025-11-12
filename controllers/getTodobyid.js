const Todo = require('../models/Todo');

const getTodoById = async (req, res) => {
    try {
        //first fetch the todo by id from model(collection).
        const id = req.params.id;
        const todo = await Todo.findById({ _id: id}); 
        //data forgiven id not found
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'No data found with given id',
            })
        }
        //data for given id found
        res.status(200).json({
            success:true,
            data:todo,
            message: `Todo ${id} data successfuly fetched`,
        })
    }
    catch (err) {
        console.error(err);
        console.log(err)
        res.status(500).json({
            success:false,
            error:err.message,
            message:'server error'
        })
    }

}
module.exports = getTodoById;