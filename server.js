const express = require('express');
const cors = require('cors');
const users = require('./routes/user');
const subscriptions = require('./routes/subscription');
const dbconnection = require('./config/database');

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1/user", users);
app.use("/api/v1/subscription", subscriptions);

async function startServer(){
    try{
        await dbconnection();

        app.listen(3000, () => {
            console.log('the server is running on port 3000!');
        })
    } catch(error){
        console.error("Failed to start server: ", error);
    }
}

startServer();