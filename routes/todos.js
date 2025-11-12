const express=require('express');
const router=express.Router();

//importing controller : router are mapped with contoller and controller are mapped with model(Schema)
const createTodo=require('../controllers/createTodo');

const getTodo=require('../controllers/getTodo');

const getTodoById=require('../controllers/getTodobyid');


const updateTodo=require('../controllers/updateTodo');
const deleteTodo = require('../controllers/deleteTodo');
//defining API routes

router.post("/createTodo",createTodo);
router.get("/getTodos",getTodo);
router.get("/getTodoById/:id",getTodoById);
router.put("/updateTodo/:id",updateTodo)
router.delete("/deleteTodo/:id",deleteTodo)



module.exports=router;







