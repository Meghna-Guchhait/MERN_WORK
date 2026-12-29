require('dotenv').config();

const express = require('express');
const cors = require('cors');

require('./database/dbconnect');

const donorrouter = require('./router/donorroute');
const bloodbankrouter = require('./router/bloodbankroute');
const requestrouter = require('./router/requestroute');
const airouter = require('./router/airoute');

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Existing routes
app.use("/blooddonor", donorrouter);
app.use("/bank", bloodbankrouter);
app.use("/bloodrequest", requestrouter);

// AI Chatbot route
app.use("/ai", airouter);

app.use('/public', express.static('public'));

app.get("/", (req, res) => {
    res.send(`<h3>Welcome to my express server...!</h3>`);
});

const port = 4000;

app.listen(port, () => {
    console.log(`server is running in the port ${port}`);
});
