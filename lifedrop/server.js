const express = require('express')  
const cors = require('cors');
require('./database/dbconnect');
const donorrouter = require('./router/donorroute');
// const bloodbankrouter=require('./router/bloodbankroute');
// const requestrouter=require('./router/requestroute')

const app = express(); 

// 1. CORS sobar age
app.use(cors());

// 2. tarpor json
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. tarpor router
app.use("/blooddonor", donorrouter);
// app.use("/bank",bloodbankrouter);
// app.use("/bloodrequest",requestrouter);

app.use('/public', express.static('public'));

app.get("/", (req,res)=>{
   res.send(`<h3> Welcome to my express server...!</h3>`)
}) 

const port = 4000;
app.listen(port,()=>{
    console.log(`server is running in the port ${port}`)
})