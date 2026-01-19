
const express = require('express');
const app = express();


// load config from env file
require("dotenv").config();

// ek to port number process.env se aayage nahi aaya to 4000 port 
// ka use kar sakte ho 
const PORT = process.env.PORT || 4000;

// middleware to parse json request body
app.use(express.json());

// import routes fro TODO API
const todoRoutes = require("./routes/todos")
// mount the todo ASPI routes
// base url ke bad api v1 ana chahiye jo ki version konsa use kar rahe ho 
// vo batata hai
app.use("/api/v1",todoRoutes);


// start server
app.listen(PORT,()=>{
     console.log(`Server started successfully at ${PORT}`);
})

// connect to the database
const dbConnect = require("./config/database");
dbConnect();

// default route 
app.get("/",(req,res)=>{
     res.send('<h1> This is HomePage </h1>')
})
