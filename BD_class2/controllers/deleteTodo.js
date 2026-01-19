
// import the model
const Todo = require("../models/Todo");

exports.deleteTodo = async(req,res) =>{
     try{
         // find out the id 
        const id = req.params.id;
         
        await Todo.findByIdAndDelete(id);   // find the id then delete

        res.json({
            success:true,
            message:"Todo deleted",
        })
       
     }
     catch(err){
       
           
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:"server error"
        })
          
     }
}