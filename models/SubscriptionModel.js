const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = mongoose.ObjectId;

const SubscriptionSchema = new Schema({
    subscriptionName: String,
    amount: String,
    renewalDate: Date,
    billingCycle: String,
    userId: ObjectId
})

const SubscriptionModel = mongoose.model('subscriptions', SubscriptionSchema);

module.exports = {
    SubscriptionModel: SubscriptionModel
}