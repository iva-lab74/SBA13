require('dotenv').config();

const express = require('express');

//app
const app = express();
//the function
const connectDB = require('./config/connection');

connectDB();

app.use(express.json());

app.get('/', (req, res) => {
    res.send( 'Zenith is running');
});

//port
const PORT = process.env.PORT || 3000;
//listen
app.listen(PORT, () => {
    console.log(`Server running ${PORT}`);
});