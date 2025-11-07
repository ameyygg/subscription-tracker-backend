const mongoose = require('mongoose');

async function dbconnection(){
    try{
        await mongoose.connect("mongodb+srv://ameyy:Underscore,124@cluster0.pfot9rh.mongodb.net/subscription-tracker-app");
        console.log('the database has connected successfully!')
    } catch(error){
        console.log('Database connection error!', error);
    }
}

module.exports = dbconnection;