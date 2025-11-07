const express = require('express');
const userauth = require('../middleware/auth');
const { SubscriptionModel } = require('../models/SubscriptionModel');

const router = express.Router();

router.get('/preview', userauth, async (req, res) => {
    try{
        const userId = req.userId;

        const subscriptions = await SubscriptionModel.find({
            userId: userId
        })

        res.json({
            subscriptions
        })
    } catch(error){
        console.log("Unable to view subscriptions!", error);
    }
})

router.post('/add', userauth, async (req, res) => {
    try{
        const userId = req.userId;
        const { subscriptionName, amount, renewalDate, billingCycle } = req.body;

        const date = new Date(renewalDate);
        date.setUTCHours(0, 0, 0, 0);

        await SubscriptionModel.create({
            subscriptionName: subscriptionName,
            amount: amount,
            renewalDate: date,
            billingCycle: billingCycle,
            userId: userId
        })

        res.json({
            message: 'Subscription added successfully!'
        })
    } catch(error){
        console.log('Unable to add subscription!', error);
    }
})

module.exports = router;