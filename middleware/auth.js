require('dotenv').config();

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

function userauth(req, res, next){
    try{
        const token = req.headers.token;

        if(!token){
            return res.json({
                message: 'You need to sign in first!'
            })
        }

        const decodedInfo = jwt.verify(token, JWT_SECRET);
        const userId = decodedInfo.id;
        req.userId = userId;

        next();
    } catch(error){
        console.log('Authentication error!', error);
    }
}

module.exports = userauth;