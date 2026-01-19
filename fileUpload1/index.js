// app create 
const express = require("express");
const app = express();


//port find karna hai
require("dotenv").config();
const PORT = process.env.PORT || 3000


// middleware add karne hai
app.use(express.json());

// this below middleware is to upload the files
const fileupload = require("express-fileupload");
app.use(fileupload());



// db se connect karna hai 
const db = require("./config/database");
db.connect();

//cloud se connect karna hai
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

// api route mount karna hai
const Upload = require("./routes/fileUpload");
app.use('/api/v1/upload',Upload);

// activate the server

app.listen(PORT,() =>{
      console.log(`app is running at ${PORT}`);
})