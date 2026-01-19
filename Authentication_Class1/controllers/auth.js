const bcrypt = require("bcrypt");  // for hashing the password library
const User = require("../model/user");
const jwt = require("jsonwebtoken");

const express = require("express");
const app = express();
app.use(express.json());

require("dotenv").config();

// signup route handler
exports.signUp = async (req, res) => {
  try {
    // get data
    const { name, email, password, role } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // secure the password
    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(password, 10);
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Error in hashing password",
      });
    }

    // create entry for user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return res.status(200).json({
      success: true,
      message: "User created successfully",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "User cannot be registered, please try again later",
    });
  }
}



// login
exports.login = async(req,res) =>{
        try{
              // data fetch
              const {email,password} = req.body;
              // validation on email and password
              if(!email || !password){
                 return res.status(400).json({
                    success:false,
                    message:"pleasse fill all the details carefully",
                 })
              }

              // check for registered user
              let user = await User.findOne({email});
              // if not a registered user
              if(!user){
                  return res.status(401).json({
                      success:false,
                      message:"user is not registered"
                  })
              }

               const payload = {
                  email:user.email,
                  id:user._id,
                  role:user.role,
               };

              // verify password and generate a JWT token
              if(await bcrypt.compare(password,user.password)){
                      // password match
                      // create a jwt token 
                      let token = jwt.sign(payload,
                        process.env.JWT_SECRET,
                        {
                              expiresIn:"2h",
                        });

                        console.log(user);
                      
                       user = user.toObject();
                     user.token = token;
                     console.log(user);
                     user.password = undefined;
                     console.log(user);
                     
                      const options = {
                           
                           expires:new Date(Date.now() + 3*24*60*60*1000),
                            httpOnly:true,
                      }
                      res.cookie()
                     res.cookie("token",token,options).status(200).json({
                          success:true,
                          token,
                          user,
                          message:"user logged in successfully",
                     });
              }
              else{
                  // password do not match
                  res.send(403).json({
                     success:false,
                     message:"password incorrect"
                  })
              }
        }
        catch(error){
               console.log(error);
               return res.status(500).json({
                  success:false,

               })
        }
}

