const express = require("express");
const  router = express.Router();

const {login,signUp} = require("../controllers/auth");
const {auth,isStudent,isAdmin} = require("../middlewares/auth");

router.post("/login",login);
router.post("/signUp",signUp);


// testing protected route for single middleware
router.get("/test",auth,(req,res)=>{
      res.json({
            success:true,
            message:"welcome to the protected route for tests",
      })
})
// protected route
router.get("/student",auth,isStudent,(req,res) =>{
     res.json({
           success:true,
           message:"welcome to the protected route for students",
     });
})

router.get("/admin",auth,isAdmin,(req,res)=>{
      res.json({
           success:true,
           message:"welcome to the protected route for admin",
     });
})

module.exports = router;