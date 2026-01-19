
// creation of HTTP server 

// server Instantiate
const express = require("express");
const app = express();


// active the server on 3000 port
app.listen(3000,()=>{
    console.log("server is started at port 3000")
})

const bodyParser = require('body-parser');

// specifically parse JSON data & add it to the request.Body object 
app.use(bodyParser.json());


// Routes
app.get('/',(req,res)=>{
      res.send("hello Jee , kaise ho ");
})

app.post('/api/cars',(req,res)=>{
    console.log("Raw Body:", req.body);   // 👈 check what is coming
    
    const {name, brand} = req.body;
    console.log("Name:", name);
    console.log("Brand:", brand);

    res.send("car submitted successfully");
});
