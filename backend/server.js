require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');


const app = express();
app.use(cors());
app.use(express.json());


connectDB(process.env.MONGO_URI);


// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/uploads', require('./routes/uploads'));


app.listen(process.env.PORT || 5000, () => console.log('Server started on port ' + (process.env.PORT||5000)));