

// auth , isStudent , isAdmin

const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req,res,next) =>{
        try{
            // extract JWT Token
            // pending other ways to fetch token
            const token = req.body.token;

            if(!token){
                 return res.status(401).json({
                        success:false,
                        message:"token missing",
                 });
            }


            // verify the token
            try{

                const decode = jwt.verify(token,process.env.JWT_SECRET);
                console.log(decode);

                req.user = decode;
            }catch(error){
                return res.status(401).json({
                     success:false,
                     message:"token is invalid",
                })
            }
               next();
        }
        catch(error){
              return res.status(401).json({
                 success:false,
                 message:"something went wrong while verifying the token",
              })
        }
}



exports.isStudent = (req,res,next)=>{
     try{

        if(req.user.role !=="student"){
            return res.status(401).json({
                success:false,
                message:"this is a protected route for students",
            });
        }
        // for proceeding the next middleware
        next();
     }
     catch(error){
          return res.status(500).json({
             success:false,
             message:"user role can not be verified",
          })
     }
}

exports.isAdmin = (req,res,next) =>{

    try{

        if(req.user.role !=="Admin"){
            return res.status(401).json({
                success:false,
                message:"this is a protected route for admin",
            });
        }
        // for proceeding the next middleware
        next();
     }
     catch(error){
          return res.status(500).json({
             success:false,
             message:"user role can not be verified",
          })
     }
}