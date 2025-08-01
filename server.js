const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes');
const PORT = 3000;


// firing up the server
const app = express();

//middlewares

app.use(express.json());

const mongoURI ='mongodb://localhost:27017/express1';
mongoose.connect(mongoURI,{

    // useNewUrlParser:true,
    // useUnifiedTopology:true,

}).then (()=>console.log('database connected successfully'))
  .catch(err =>console.errord('database connection error',err));


  // use task routes


app.use('/',taskRoutes);



app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`);
})
