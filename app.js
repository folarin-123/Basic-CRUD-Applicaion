const express = require('express');
const morgan = require('morgan');
require('dotenv').config();
const app = express();

const connectDB = require('./config/db');
const userRoutes = require('./src/routes/user.routes');




app.use(morgan('dev'));
app.use(express.json());


const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World!'); 
}); 

//routes
app.use('/api/users', userRoutes);



app.listen(PORT, () => { 
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});