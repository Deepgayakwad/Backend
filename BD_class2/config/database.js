const mongoose = require("mongoose");


// due to this line all are load into process object from environment
require("dotenv").config();


// This forms the connection between Node.js and database 
const dbConnect = () =>{
     mongoose.connect(process.env.DATABASE_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
     })
     .then(()=> console.log("db ka connection is successful"))
     .catch((error) => {
         console.log("Issue in DB Connection");
         console.error(error.message);
         process.exit(1);
     });
}

module.exports = dbConnect;