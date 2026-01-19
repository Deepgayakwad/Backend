// import the model
const Todo = require("../models/Todo");

// define route handler

exports.createTodo = async(req,res) =>{
    try{
          // extract title and description from request body
          const {title,description} = req.body;

          // create a new todo object and insert this new object into db
          const responce = await Todo.create({title,description});

          // send a json responce with a success flag
          res.status(200).json(
            {
                success:true,
                data:responce,
                message:"Entry Created Successfully"
            }
          )
    }
    catch(err){
         console.log(err);
         res.status(500)
         .json({
            success:false,
            data:"internal server error",
            message:err.message
         })
    }

}