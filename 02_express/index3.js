const express = require("express");

const app = express();
app.use(express.json());

let port = 3000;

app.listen(port, () =>{
     console.log(`server is running on port ${port}`);
})

app.use((req,res) => {
     console.log("request is received ");
})