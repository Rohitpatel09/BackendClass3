const express=require('express');
const router=express.Router();

//importing controller : router are mapped with contoller and controller are mapped with model(Schema)
const createTodo=require('../controllers/createTodo');

//defining API routes

router.post("/createTodo",createTodo);


module.exports=router;







