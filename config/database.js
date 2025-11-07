require('dotenv').config();

const mongoose = require('mongoose');

async function dbconnection(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('the database has connected successfully!')
    } catch(error){
        console.log('Database connection error!', error);
    }
}

module.exports = dbconnection;