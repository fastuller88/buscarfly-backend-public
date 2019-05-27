'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var PayoutsSchema = new Schema({
    _id: Schema.Types.ObjectId,
    booking: { type: Schema.Types.ObjectId, ref: 'Booking' },
    affiliate: { type: Schema.Types.ObjectId, ref: 'Affiliates' },
    date_created: Date,
    currency: {},
    value: Number,
    status: {
        type: String,
        default: 'pending'
    },
    document: String

});

module.exports = mongoose.model('Payouts', PayoutsSchema);