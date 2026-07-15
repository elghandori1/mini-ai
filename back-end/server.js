const express = require('express');
const ChatRoute = require('./Routes/ChatRoute')
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json()); 

app.use('/api', ChatRoute);

app.listen(3000);